import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const achmeainsurancecontractsRouter = t.router({
  getAchmeainsurancecontracts: t.procedure
    .input(
      type({
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type(
        type(
          type(
            type({
              'currentPage?': type('number.integer').describe(
                'Current page returned in the response',
              ),
              'pageSize?': type('number.integer').describe('Number of records in the response'),
              'totalPages?': type('number.integer').describe('Number of pages available'),
              'totalSize?': type('number.integer').describe(
                'Total number of records, taking into account the given filter.',
              ),
            }).describe('data to be used for paging'),
          ).and(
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
          ),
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
          '_embedded?': type(
            type({
              'belongsToEmployerId?': type('string.uuid')
                .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                .describe(
                  'The unique identifier (a GUID/UUID) for the employer to which the Achmea isurance contract belongs. This id can be used for acquiring the list of employees for the employer.\n',
                ),
              'contractNumber?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
                )
                .describe(
                  'The contract number (Dutch: polisnummer) for the Achmea insurance contract.',
                ),
              'endDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe('The date at which the Achmea isurance contract ends.'),
              'id?': type('string.uuid')
                .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                .describe('The unique identifier of an object (GUID/UUID)'),
              'startDate?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('The date at which the Achmea isurance contract starts.'),
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAchmeainsurancecontractsAchmeaInsuranceContractIdInsuredwagecalculationpercentages: t.procedure
    .input(
      type({
        achmeaInsuranceContractId: 'string.uuid',
        'filter?': 'string',
        'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type(
        type(
          type(
            type({
              'currentPage?': type('number.integer').describe(
                'Current page returned in the response',
              ),
              'pageSize?': type('number.integer').describe('Number of records in the response'),
              'totalPages?': type('number.integer').describe('Number of pages available'),
              'totalSize?': type('number.integer').describe(
                'Total number of records, taking into account the given filter.',
              ),
            }).describe('data to be used for paging'),
          ).and(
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
          ),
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
          '_embedded?': type(
            type({
              'endDate?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              )
                .or('null')
                .describe(
                  'The last day on which the percentages apply to the wages of all employees included in the Achmea insurance contract. This field is empty when the percentages currently apply.',
                ),
              'holidayAllowancePercentage?': type('number | null').describe(
                'The percentage of the gross wage used to determine the holiday allowance.',
              ),
              'id?': type('string.uuid')
                .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                .describe('The unique identifier of an object (GUID/UUID)'),
              'startDate?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe(
                'The first day on which the percentages apply to the wages of all employees included in the Achmea insurance contract.',
              ),
              'yearEndPercentage?': type('number | null').describe(
                'The percentage of the gross wage used to determine the year-end bonus.',
              ),
            }),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
