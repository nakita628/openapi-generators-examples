import { t, type UnwrapSchema } from 'elysia'

export const AchmeainsurancecontractsModel = {
  GetAchmeaInsuranceContractsByUserIdQuery: t.Object({
    filter: t.Optional(t.String({ example: 'cancellationPeriodTimeUnit.key eq 4' })),
    orderBy: t.Optional(
      t.String({ pattern: '^-?\\w+(,-?\\w+)*$', example: '-companyName,address.houseNumber' }),
    ),
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 2,
        default: 1,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 20,
        default: 250,
      }),
    ),
  }),
  GetAchmeaInsuranceContractsByUserIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetAchmeaInsuranceContractsByUserIdResponse400: t.Intersect([
    t.Object(
      {
        currentPage: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Current page returned in the response',
          }),
        ),
        pageSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 250,
            description: 'Number of records in the response',
          }),
        ),
        totalPages: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Number of pages available',
          }),
        ),
        totalSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 650,
            description: 'Total number of records, taking into account the given filter.',
          }),
        ),
      },
      { description: 'data to be used for paging' },
    ),
    t.Object(
      {
        version: t.Optional(
          t.Object({
            obsoleteDate: t.Optional(
              t.Union([
                t.Date({
                  description:
                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                }),
                t.Null(),
              ]),
            ),
            resourceVersion: t.Optional(
              t.Date({
                example: '2018-12-31',
                description: 'The resource version of the object in the response',
              }),
            ),
          }),
        ),
      },
      { description: 'The version of the resource' },
    ),
    t.Object(
      {
        messages: t.Optional(
          t.Array(
            t.Object({
              code: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  example: 12,
                  description: 'Identifying code for the message',
                }),
              ),
              description: t.Optional(
                t.String({
                  example: 'Invalid value for <field>',
                  description: 'Describes the message',
                }),
              ),
              id: t.Optional(
                t.Union([
                  t.String({
                    format: 'uuid',
                    example: '904d6856-6034-4624-bcbc-886188c115c5',
                    description:
                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                  }),
                  t.Null(),
                ]),
              ),
              properties: t.Optional(
                t.Array(t.String(), {
                  description: 'An array that can contain additional information',
                }),
              ),
              type: t.Optional(
                t.String({
                  example: 'BrokenBusinessRule',
                  description:
                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                }),
              ),
            }),
          ),
        ),
      },
      { description: 'a broken business rule indacateds that the given payload is not valide' },
    ),
    t.Object({ _embedded: t.Optional(t.Array(t.Object({}))) }),
  ]),
  GetAchmeaInsuranceContractsByUserIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetAchmeaInsuranceContractsByUserIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
  GetWagePercentagesByAchmeaInsuranceContractIdParams: t.Object({
    achmeaInsuranceContractId: t.String({ format: 'uuid' }),
  }),
  GetWagePercentagesByAchmeaInsuranceContractIdQuery: t.Object({
    filter: t.Optional(t.String({ example: 'cancellationPeriodTimeUnit.key eq 4' })),
    orderBy: t.Optional(
      t.String({ pattern: '^-?\\w+(,-?\\w+)*$', example: '-companyName,address.houseNumber' }),
    ),
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 2,
        default: 1,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 20,
        default: 250,
      }),
    ),
  }),
  GetWagePercentagesByAchmeaInsuranceContractIdHeaders: t.Object({
    authorization: t.String({ pattern: '^Bearer\\s[\\w-]+$', example: 'Bearer <TOKEN>' }),
    accept: t.String({ example: 'application/json;version=2018-01-01' }),
  }),
  GetWagePercentagesByAchmeaInsuranceContractIdResponse400: t.Intersect([
    t.Object(
      {
        currentPage: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'Current page returned in the response',
          }),
        ),
        pageSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 250,
            description: 'Number of records in the response',
          }),
        ),
        totalPages: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description: 'Number of pages available',
          }),
        ),
        totalSize: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 650,
            description: 'Total number of records, taking into account the given filter.',
          }),
        ),
      },
      { description: 'data to be used for paging' },
    ),
    t.Object(
      {
        version: t.Optional(
          t.Object({
            obsoleteDate: t.Optional(
              t.Union([
                t.Date({
                  description:
                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                }),
                t.Null(),
              ]),
            ),
            resourceVersion: t.Optional(
              t.Date({
                example: '2018-12-31',
                description: 'The resource version of the object in the response',
              }),
            ),
          }),
        ),
      },
      { description: 'The version of the resource' },
    ),
    t.Object(
      {
        messages: t.Optional(
          t.Array(
            t.Object({
              code: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  example: 12,
                  description: 'Identifying code for the message',
                }),
              ),
              description: t.Optional(
                t.String({
                  example: 'Invalid value for <field>',
                  description: 'Describes the message',
                }),
              ),
              id: t.Optional(
                t.Union([
                  t.String({
                    format: 'uuid',
                    example: '904d6856-6034-4624-bcbc-886188c115c5',
                    description:
                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                  }),
                  t.Null(),
                ]),
              ),
              properties: t.Optional(
                t.Array(t.String(), {
                  description: 'An array that can contain additional information',
                }),
              ),
              type: t.Optional(
                t.String({
                  example: 'BrokenBusinessRule',
                  description:
                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                }),
              ),
            }),
          ),
        ),
      },
      { description: 'a broken business rule indacateds that the given payload is not valide' },
    ),
    t.Object({ _embedded: t.Optional(t.Array(t.Object({}))) }),
  ]),
  GetWagePercentagesByAchmeaInsuranceContractIdResponse401: t.Object({
    message: t.Optional(t.String({ example: 'Authorization has been denied for this request.' })),
  }),
  GetWagePercentagesByAchmeaInsuranceContractIdResponse403: t.Object({
    message: t.Optional(
      t.String({
        example:
          'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
      }),
    ),
  }),
} as const

export type AchmeainsurancecontractsModel = {
  [k in keyof typeof AchmeainsurancecontractsModel]: UnwrapSchema<
    (typeof AchmeainsurancecontractsModel)[k]
  >
}
