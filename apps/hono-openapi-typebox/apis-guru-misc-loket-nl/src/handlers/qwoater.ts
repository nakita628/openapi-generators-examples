import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const qwoaterHandler = new Hono().get(
  '/qwoater/employers',
  describeRoute({
    description:
      "__Activity name :__ GetQwoaterEmployersByUser\n\nReturns a list of employerIds that have at least one Qwoater product enabled with the corresponding providerId and lastModifiedVersionNumber for the employer.\n\n**What does the 'last modified' version number reflect**\n\nThe sequence number of an employer is a sequential number that reflects whether any changes have occurred in any of its UNDERLYING employments.\n\nMore precisely, it reflects the sequence number after the latest change of any database record that relates to an employment within this employer.   What we consider to be 'underlying' employment data is based on a predefined set of tables, and of course given id.  This predefined set of tables can be found [here](../TablesLastModifiedVersionNumber.xlsx)\n\nThe scope of this predefined set is to represent 'static' employment data (vaste gegevens), and thus excludes payroll period data (variabele gegevens).\n\n**When to use**\n\nThis endpoint is most useful for integrations that regularly synchronize Loket employment data with another system.  As there are no webhooks available, in practice these integrations would need to regularly poll all data to see whether there any changes in the employment data.  The most elementary approach of getting all employment data every time you sync acquires a LOT of calls, in some cases even millions per day.  Even though we can handle quite a lot, this is not always the desired way for both client and server. Hence, this endpoint enables an alternative solution to set up such an integration.\n\n**How to use**\n\nWith every update (including additions and deletions) the version number will increase. I.e. the version number will NEVER decrease over time.  (Please note this is not only true within the context of a single employer (or any other entity) but applies to all changes in the database).\nConsequently, in practice one would use this endpoint to check if any empLoyer version numbers have increased by applying the filter query parameter to the version field, for example `?filter=lastModifiedVersionNumber gt 70429274`.\n\n*Recommended usage*\n\n* Perform your regular synchronization of static employment data\n* Store the highest version number, for which you have now processed all changes. (You may use the following parameter to do this `?orderBy=-lastModifiedVersionNumber` )\n* Next time you want to perform synchronization. Call this endpoint with parameter `?filter=lastModifiedVersionNumber gt {{YourVersionNumber}}`\n* Only get employment information for employers that are included in that filtered list. (exclude all other employers as you already know there have been no changes since the last synchronization)\n",
    operationId: 'GetQwoaterEmployersByUser',
    responses: {
      '200': {
        content: {
          'application/json;version=2018-01-01': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      currentPage: Type.Optional(
                        Type.Integer({
                          description: 'Current page returned in the response',
                          examples: [2],
                        }),
                      ),
                      pageSize: Type.Optional(
                        Type.Integer({
                          description: 'Number of records in the response',
                          examples: [250],
                        }),
                      ),
                      totalPages: Type.Optional(
                        Type.Integer({ description: 'Number of pages available', examples: [3] }),
                      ),
                      totalSize: Type.Optional(
                        Type.Integer({
                          description:
                            'Total number of records, taking into account the given filter.',
                          examples: [650],
                        }),
                      ),
                    },
                    { description: 'data to be used for paging' },
                  ),
                  Type.Object(
                    {
                      version: Type.Optional(
                        Type.Object({
                          obsoleteDate: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date',
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          resourceVersion: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'The version of the resource' },
                  ),
                  Type.Object(
                    {
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Optional(
                              Type.Integer({
                                description: 'Identifying code for the message',
                                examples: [12],
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: 'Describes the message',
                                examples: ['<some warning>'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            properties: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['Warning'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    },
                    {
                      description:
                        'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    },
                  ),
                  Type.Object({
                    _embedded: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              pattern:
                                '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                              description: 'The unique identifier of an object (GUID/UUID)',
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            }),
                          ),
                          lastModifiedVersionNumber: Type.Optional(
                            Type.Integer({
                              description:
                                'The version number reflects the latest version of all predefined underlying tables of this employer.',
                              examples: [70429274999853],
                              readOnly: true,
                            }),
                          ),
                          providerId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              pattern:
                                '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                              description: 'The unique identifier of a provider (GUID/UUID)',
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ]),
              ),
            ),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      currentPage: Type.Optional(
                        Type.Integer({
                          description: 'Current page returned in the response',
                          examples: [2],
                        }),
                      ),
                      pageSize: Type.Optional(
                        Type.Integer({
                          description: 'Number of records in the response',
                          examples: [250],
                        }),
                      ),
                      totalPages: Type.Optional(
                        Type.Integer({ description: 'Number of pages available', examples: [3] }),
                      ),
                      totalSize: Type.Optional(
                        Type.Integer({
                          description:
                            'Total number of records, taking into account the given filter.',
                          examples: [650],
                        }),
                      ),
                    },
                    { description: 'data to be used for paging' },
                  ),
                  Type.Object(
                    {
                      version: Type.Optional(
                        Type.Object({
                          obsoleteDate: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date',
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          resourceVersion: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'The version of the resource' },
                  ),
                  Type.Object(
                    {
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Optional(
                              Type.Integer({
                                description: 'Identifying code for the message',
                                examples: [12],
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: 'Describes the message',
                                examples: ['Invalid value for <field>'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            properties: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['BrokenBusinessRule'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    },
                    {
                      description:
                        'a broken business rule indacateds that the given payload is not valide',
                    },
                  ),
                  Type.Object({ _embedded: Type.Optional(Type.Array(Type.Object({}))) }),
                ]),
              ),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({ examples: ['Authorization has been denied for this request.'] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({
                      examples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Forbidden',
      },
      '404': { description: 'Not Found' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'List of employers using Qwoater',
    tags: ['Qwoater'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        orderBy: Type.Optional(
          Type.String({
            pattern: '^-?\\w+(,-?\\w+)*$',
            examples: ['-companyName,address.houseNumber'],
          }),
        ),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
