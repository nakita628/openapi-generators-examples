import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const rdwservicesHandler = new Hono().get(
  '/rdwservices/additionaltaxliability',
  describeRoute({
    description:
      '__Activity name:__ GetAdditionalTaxliabilityByLicensePlateNumber\n\nThis endpoint allows the user to acquire values for specific properties in the company car resource. This endpoint will require a license plate number (vehicle registration number), and will return aggregated data based on its RDW-registration.\n',
    operationId: 'GetAdditionalTaxliabilityByLicensePlateNumber',
    responses: {
      '200': {
        content: {
          'application/json;version=2018-01-01': {
            schema: resolver(
              type(
                type(
                  type({
                    'version?': type({
                      'obsoleteDate?': type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      )
                        .or('null')
                        .describe(
                          'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                        ),
                      'resourceVersion?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('The resource version of the object in the response'),
                    }),
                  }).describe('The version of the resource'),
                ).and(
                  type({
                    'messages?': type(
                      type({
                        'code?': type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('Identifying code for the message'),
                        'description?': type('string').describe('Describes the message'),
                        'id?': type('string.uuid | null').describe(
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                        ),
                        'properties?': type('string[]').describe(
                          'An array that can contain additional information',
                        ),
                        'type?': type('string').describe(
                          'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                        ),
                      }),
                    ).array(),
                  }).describe(
                    'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                  ),
                ),
              ).and(
                type({
                  'content?': type(
                    type({
                      'additionalTaxLiabilityGroup?': type(
                        type({
                          'key?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                          'value?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                            ),
                        }),
                      )
                        .or('null')
                        .describe(
                          'Indicates what additional tax liability percentage (bijtelling) should be used for calculating the tax liabiltiy in the payroll process.\n',
                        ),
                      'dateOfFirstAdmission?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe(
                        'First day of admission for the vehicle (datum eerste toelating). ',
                      ),
                      'licensePlateNumber?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                        )
                        .describe(
                          'Vehicle registration (license plate of the vehicle). The number should be provided with or without any hyphens (-).\n',
                        ),
                      'valueForTaxPurposes?': type('number >= 0.01 & number <= 999999.99').describe(
                        'The value of the vehicle for tax purposes. This field may only be NULL if a reason for no additional tax liability (reden voor geen bijtelling) is provided.\n',
                      ),
                    }),
                  ).or('null'),
                }),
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
              type(
                type(
                  type({
                    'version?': type({
                      'obsoleteDate?': type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      )
                        .or('null')
                        .describe(
                          'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                        ),
                      'resourceVersion?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('The resource version of the object in the response'),
                    }),
                  }).describe('The version of the resource'),
                ).and(
                  type({
                    'messages?': type(
                      type({
                        'code?': type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('Identifying code for the message'),
                        'description?': type('string').describe('Describes the message'),
                        'id?': type('string.uuid | null').describe(
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                        ),
                        'properties?': type('string[]').describe(
                          'An array that can contain additional information',
                        ),
                        'type?': type('string').describe(
                          'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                        ),
                      }),
                    ).array(),
                  }).describe(
                    'a broken business rule indacateds that the given payload is not valide',
                  ),
                ),
              ).and(type({ 'content?': type({}) })),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        description: 'Unauthorized',
      },
      '403': {
        content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        description: 'Forbidden',
      },
      '404': { description: 'Not Found' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Acquire the additional tax liability by the license plate number (company car)',
    tags: ['Fiscal company car'],
  }),
  validator('query', type({ licensePlateNumber: 'string' })),
  validator(
    'header',
    type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
