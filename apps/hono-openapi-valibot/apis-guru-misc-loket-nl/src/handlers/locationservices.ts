import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const locationservicesHandler = new Hono().get(
  '/locationservices/address',
  describeRoute({
    description:
      '__Activity name :__  GetAddressyByPostalCodeAndHouseNumber <br/> Acquire the address for a combination of `postalCode` and `houseNumber`.  Only Dutch addresses are supported. Both the postalCode and houseNumber have to be specified as query parameters to perform a succesful call to this endpoint. The city and street name returned by this endpoint are according to the nen standard     <br/>\n',
    operationId: 'GetAddressByPostalCodeAndHouseNumber',
    responses: {
      '200': {
        content: {
          'application/json;version=2018-01-01': {
            schema: resolver(
              v.intersect([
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
                    content: v.partial(
                      v.object({
                        city: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(24)),
                          v.description('City of the address'),
                          v.metadata({ examples: ['Leiden'], readOnly: false }),
                        ),
                        coordinates: v.pipe(
                          v.nullable(
                            v.partial(
                              v.object({
                                latitude: v.pipe(
                                  v.number(),
                                  v.description('Lattitude of the location'),
                                  v.metadata({ examples: [51.62132245], readOnly: true }),
                                ),
                                longitude: v.pipe(
                                  v.number(),
                                  v.description('Longitude of the location'),
                                  v.metadata({ examples: [5.55417593], readOnly: true }),
                                ),
                              }),
                            ),
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                        houseNumber: v.pipe(
                          v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('House number of the address'),
                          v.metadata({ examples: [12], readOnly: false }),
                        ),
                        postalCode: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(9)),
                          v.description('The postal code of the address'),
                          v.metadata({ examples: ['1234AA'], readOnly: false }),
                        ),
                        province: v.pipe(
                          v.nullable(
                            v.partial(
                              v.object({
                                key: v.pipe(
                                  v.nullable(
                                    v.pipe(
                                      v.number(),
                                      v.integer(),
                                      v.minValue(-2147483648),
                                      v.maxValue(2147483647),
                                    ),
                                  ),
                                  v.description(
                                    'The key for the province. Posible values can be aquired via the metadata endpoint',
                                  ),
                                  v.metadata({ examples: [1], readOnly: false }),
                                ),
                                value: v.pipe(
                                  v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                                  v.description(
                                    'The name of the province. Only the Dutch provices are supported and not translated',
                                  ),
                                  v.metadata({ examples: ['Noord-Holland'], readOnly: true }),
                                ),
                              }),
                            ),
                          ),
                          v.description('A Dutch province'),
                        ),
                        street: v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(24)),
                          v.description('Streetname of the address'),
                          v.metadata({ examples: ['Voordijk'], readOnly: false }),
                        ),
                      }),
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
                v.partial(v.object({ content: v.partial(v.object({})) })),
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
    summary: 'Acquire the address for a combination of `postalCode` and `houseNumber`',
    tags: ['Address'],
  }),
  validator(
    'query',
    v.object({
      postalCode: v.string(),
      houseNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json;version=2018-01-01'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
