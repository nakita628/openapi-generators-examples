import { t, type UnwrapSchema } from 'elysia'

export const ReturnsModel = {
  getReturnsQuery: t.Object({
    fromDate: t.String(),
    toDate: t.String(),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 80 })),
  }),
  getReturnsResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            {
              comments: t.Optional(t.Union([t.String(), t.Null()])),
              createdAt: t.Date(),
              createdBy: t.Unknown(),
              id: t.Integer({ maximum: 9007199254740991 }),
              order: t.Optional(
                t.Union([
                  t.Object({
                    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    merchantId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    merchantOrderId: t.Optional(t.String()),
                  }),
                  t.Null(),
                ]),
              ),
              reason: t.Object({ id: t.Integer({ maximum: 9007199254740991 }), title: t.String() }),
              returnedBy: t.Optional(t.String()),
              rmaItems: t.Optional(
                t.Array(
                  t.Object(
                    {
                      comments: t.Optional(t.Union([t.String(), t.Null()])),
                      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      item: t.Optional(
                        t.Object({
                          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          sku: t.Optional(t.String()),
                        }),
                      ),
                      nonRestockedReason: t.Optional(
                        t.Union([
                          t.Object({
                            id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                            title: t.Optional(t.String()),
                          }),
                          t.Null(),
                        ]),
                      ),
                      quantityExpected: t.Optional(
                        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
                      ),
                      quantityRestocked: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      quantityReturned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      quantityShipped: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    },
                    { title: 'RmaItem.v2' },
                  ),
                ),
              ),
              rmaNumber: t.Optional(t.Union([t.String(), t.Null()])),
              status: t.Object({ id: t.Integer({ maximum: 9007199254740991 }), title: t.String() }),
              updatedAt: t.Date(),
              updatedBy: t.Object(
                { id: t.Integer({ maximum: 9007199254740991 }) },
                { title: 'User.v2' },
              ),
            },
            { title: 'Return.v2' },
          ),
        ),
      ),
      meta: t.Optional(
        t.Object({
          pagination: t.Optional(
            t.Object(
              {
                count: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Count of records returned in response, this will be equal to or less then the limit parameter',
                  }),
                ),
                currentPage: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Current page of the response, this will match the page parameter',
                  }),
                ),
                total: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total number of records available to request',
                  }),
                ),
                totalPages: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total number of pages available to request',
                  }),
                ),
              },
              { title: 'Pagination.v2' },
            ),
          ),
        }),
      ),
    },
    { title: 'ReturnsArray.v2' },
  ),
  putReturnsBody: t.Object(
    {
      items: t.Array(
        t.Object({
          quantityExpected: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 1 }),
          sku: t.String(),
        }),
      ),
      merchantOrderId: t.Optional(t.String()),
      recipient: t.Unknown(),
      rmaNumber: t.String(),
    },
    { title: 'RmaRequest.v2' },
  ),
  putReturnsResponse201: t.Object(
    {
      items: t.Array(
        t.Object({
          quantityExpected: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 1 }),
          sku: t.String(),
        }),
      ),
      merchantOrderId: t.Optional(t.String()),
      recipient: t.Object(
        {
          address1: t.String(),
          address2: t.Optional(t.String()),
          addressLocality: t.String({ description: 'City' }),
          addressRegion: t.String({ description: 'Province / State' }),
          companyName: t.Optional(t.String()),
          country: t.String({ description: 'Ideally provide the two character ISO code' }),
          email: t.Optional(t.String()),
          firstName: t.String(),
          id: t.Integer({ maximum: 9007199254740991 }),
          iso: t.Optional(
            t.Object(
              {
                id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                iso2: t.Optional(
                  t.String({ pattern: '[A-Z]{2}', description: 'Two character ISO code' }),
                ),
                name: t.Optional(t.String({ description: 'Country Name' })),
              },
              { title: 'IsoCountry.v2' },
            ),
          ),
          lastName: t.String(),
          phone: t.Optional(t.String()),
          postalCode: t.String({ description: 'Postal Code / Zip' }),
          updatedAt: t.Optional(t.Date()),
          updatedBy: t.Optional(t.Unknown()),
        },
        { title: 'Consignee.v2', description: '' },
      ),
      rmaNumber: t.String(),
    },
    { title: 'RmaResponse.v2' },
  ),
  putReturnsResponse202: t.Unknown(),
  putReturnsResponse404: t.Unknown(),
  putReturnsResponse409: t.Unknown(),
} as const

export type ReturnsModel = {
  [k in keyof typeof ReturnsModel]: UnwrapSchema<(typeof ReturnsModel)[k]>
}
