import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const achmeainsurancecontractsHandler = new Hono()
  .get(
    '/achmeainsurancecontracts',
    describeRoute({
      description:
        '__Activity name :__ GetAchmeaInsuranceContractsByUserId\nGet a list of all Achmea insurance contracts accessible to the current user\n',
      operationId: 'GetAchmeaInsuranceContractsByUserId',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        currentPage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Current page returned in the response'),
                          v.metadata({ examples: [2] }),
                        ),
                        pageSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of records in the response'),
                          v.metadata({ examples: [250] }),
                        ),
                        totalPages: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pages available'),
                          v.metadata({ examples: [3] }),
                        ),
                        totalSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of records, taking into account the given filter.',
                          ),
                          v.metadata({ examples: [650] }),
                        ),
                      }),
                    ),
                    v.description('data to be used for paging'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        version: v.partial(
                          v.object({
                            obsoleteDate: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              ),
                            ),
                            resourceVersion: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description('The resource version of the object in the response'),
                              v.metadata({ examples: ['2018-12-31'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    v.description('The version of the resource'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        messages: v.array(
                          v.partial(
                            v.object({
                              code: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Identifying code for the message'),
                                v.metadata({ examples: [12] }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.description('Describes the message'),
                                v.metadata({ examples: ['<some warning>'] }),
                              ),
                              id: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                    ),
                                  ),
                                ),
                                v.description(
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                ),
                                v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                              ),
                              properties: v.pipe(
                                v.array(v.string()),
                                v.description('An array that can contain additional information'),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                ),
                                v.metadata({ examples: ['Warning'] }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    ),
                  ),
                  v.partial(
                    v.object({
                      _embedded: v.array(
                        v.partial(
                          v.object({
                            belongsToEmployerId: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                                v.regex(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ),
                              v.description(
                                'The unique identifier (a GUID/UUID) for the employer to which the Achmea isurance contract belongs. This id can be used for acquiring the list of employees for the employer.\n',
                              ),
                              v.metadata({
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            contractNumber: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(20)),
                              v.description(
                                'The contract number (Dutch: polisnummer) for the Achmea insurance contract.',
                              ),
                              v.metadata({ examples: ['0015697843'], readOnly: true }),
                            ),
                            endDate: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              v.description('The date at which the Achmea isurance contract ends.'),
                              v.metadata({ examples: ['2025-05-21'], readOnly: false }),
                            ),
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                                v.regex(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ),
                              v.description('The unique identifier of an object (GUID/UUID)'),
                              v.metadata({
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            startDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description(
                                'The date at which the Achmea isurance contract starts.',
                              ),
                              v.metadata({ examples: ['2018-05-21'], readOnly: true }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        currentPage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Current page returned in the response'),
                          v.metadata({ examples: [2] }),
                        ),
                        pageSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of records in the response'),
                          v.metadata({ examples: [250] }),
                        ),
                        totalPages: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pages available'),
                          v.metadata({ examples: [3] }),
                        ),
                        totalSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of records, taking into account the given filter.',
                          ),
                          v.metadata({ examples: [650] }),
                        ),
                      }),
                    ),
                    v.description('data to be used for paging'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        version: v.partial(
                          v.object({
                            obsoleteDate: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              ),
                            ),
                            resourceVersion: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description('The resource version of the object in the response'),
                              v.metadata({ examples: ['2018-12-31'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    v.description('The version of the resource'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        messages: v.array(
                          v.partial(
                            v.object({
                              code: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Identifying code for the message'),
                                v.metadata({ examples: [12] }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.description('Describes the message'),
                                v.metadata({ examples: ['Invalid value for <field>'] }),
                              ),
                              id: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                    ),
                                  ),
                                ),
                                v.description(
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                ),
                                v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                              ),
                              properties: v.pipe(
                                v.array(v.string()),
                                v.description('An array that can contain additional information'),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                ),
                                v.metadata({ examples: ['BrokenBusinessRule'] }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'a broken business rule indacateds that the given payload is not valide',
                    ),
                  ),
                  v.partial(v.object({ _embedded: v.array(v.partial(v.object({}))) })),
                ]),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Authorization has been denied for this request.'] }),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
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
      summary: 'list of insurance contracts',
      tags: ['Achmea'],
    }),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        ),
        orderBy: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?\w+(,-?\w+)*$/)),
            v.metadata({ examples: ['-companyName,address.houseNumber'] }),
          ),
        ),
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [2], default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '250',
          ),
          v.metadata({ examples: [20], default: 250 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/achmeainsurancecontracts/:achmeaInsuranceContractId/insuredwagecalculationpercentages',
    describeRoute({
      description:
        '__Activity name :__ GetWagePercentagesByAchmeaInsuranceContractId\n\nGet a list of all wage percentages (year-end bonus and holiday allowance percentages) for an Achmea insurance contract.\n',
      operationId: 'GetWagePercentagesByAchmeaInsuranceContractId',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        currentPage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Current page returned in the response'),
                          v.metadata({ examples: [2] }),
                        ),
                        pageSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of records in the response'),
                          v.metadata({ examples: [250] }),
                        ),
                        totalPages: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pages available'),
                          v.metadata({ examples: [3] }),
                        ),
                        totalSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of records, taking into account the given filter.',
                          ),
                          v.metadata({ examples: [650] }),
                        ),
                      }),
                    ),
                    v.description('data to be used for paging'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        version: v.partial(
                          v.object({
                            obsoleteDate: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              ),
                            ),
                            resourceVersion: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description('The resource version of the object in the response'),
                              v.metadata({ examples: ['2018-12-31'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    v.description('The version of the resource'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        messages: v.array(
                          v.partial(
                            v.object({
                              code: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Identifying code for the message'),
                                v.metadata({ examples: [12] }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.description('Describes the message'),
                                v.metadata({ examples: ['<some warning>'] }),
                              ),
                              id: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                    ),
                                  ),
                                ),
                                v.description(
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                ),
                                v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                              ),
                              properties: v.pipe(
                                v.array(v.string()),
                                v.description('An array that can contain additional information'),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                ),
                                v.metadata({ examples: ['Warning'] }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    ),
                  ),
                  v.partial(
                    v.object({
                      _embedded: v.array(
                        v.partial(
                          v.object({
                            endDate: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'The last day on which the percentages apply to the wages of all employees included in the Achmea insurance contract. This field is empty when the percentages currently apply.',
                              ),
                              v.metadata({ readOnly: false }),
                            ),
                            holidayAllowancePercentage: v.pipe(
                              v.nullable(v.number()),
                              v.description(
                                'The percentage of the gross wage used to determine the holiday allowance.',
                              ),
                              v.metadata({ examples: [8], readOnly: false }),
                            ),
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                                v.regex(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ),
                              v.description('The unique identifier of an object (GUID/UUID)'),
                              v.metadata({
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            startDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description(
                                'The first day on which the percentages apply to the wages of all employees included in the Achmea insurance contract.',
                              ),
                              v.metadata({ examples: ['2018-01-21'], readOnly: false }),
                            ),
                            yearEndPercentage: v.pipe(
                              v.nullable(v.number()),
                              v.description(
                                'The percentage of the gross wage used to determine the year-end bonus.',
                              ),
                              v.metadata({ examples: [15], readOnly: false }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        currentPage: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Current page returned in the response'),
                          v.metadata({ examples: [2] }),
                        ),
                        pageSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of records in the response'),
                          v.metadata({ examples: [250] }),
                        ),
                        totalPages: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pages available'),
                          v.metadata({ examples: [3] }),
                        ),
                        totalSize: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Total number of records, taking into account the given filter.',
                          ),
                          v.metadata({ examples: [650] }),
                        ),
                      }),
                    ),
                    v.description('data to be used for paging'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        version: v.partial(
                          v.object({
                            obsoleteDate: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              ),
                            ),
                            resourceVersion: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description('The resource version of the object in the response'),
                              v.metadata({ examples: ['2018-12-31'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    v.description('The version of the resource'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        messages: v.array(
                          v.partial(
                            v.object({
                              code: v.pipe(
                                v.pipe(
                                  v.number(),
                                  v.integer(),
                                  v.minValue(-2147483648),
                                  v.maxValue(2147483647),
                                ),
                                v.description('Identifying code for the message'),
                                v.metadata({ examples: [12] }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.description('Describes the message'),
                                v.metadata({ examples: ['Invalid value for <field>'] }),
                              ),
                              id: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                    ),
                                  ),
                                ),
                                v.description(
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                ),
                                v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                              ),
                              properties: v.pipe(
                                v.array(v.string()),
                                v.description('An array that can contain additional information'),
                              ),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                ),
                                v.metadata({ examples: ['BrokenBusinessRule'] }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'a broken business rule indacateds that the given payload is not valide',
                    ),
                  ),
                  v.partial(v.object({ _embedded: v.array(v.partial(v.object({}))) })),
                ]),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Authorization has been denied for this request.'] }),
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
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({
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
      summary: 'list of wage percentages for an insurance contract',
      tags: ['Achmea'],
    }),
    validator(
      'param',
      v.object({
        achmeaInsuranceContractId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
        ),
        orderBy: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?\w+(,-?\w+)*$/)),
            v.metadata({ examples: ['-companyName,address.houseNumber'] }),
          ),
        ),
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [2], default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '250',
          ),
          v.metadata({ examples: [20], default: 250 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
