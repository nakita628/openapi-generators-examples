import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const portalVtexcommercestableComBrRouter = t.router({
  postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceId: t.procedure
    .input(
      type({
        id: 'string',
        categories: type(
          type({
            'children?': type(
              type({
                children: type('unknown[] | null').describe(
                  'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                ),
                id: type('string').describe('ID of the child  category in the marketplace.'),
                name: type('string').describe('Name of the child  category in the marketplace.'),
                specifications: type(
                  type({
                    attributeName: type('string').describe(
                      'Name of the attribute sent as a specification.',
                    ),
                    attributeValues: type(
                      type({ valueName: type('string').describe('Name of the value') }).describe(
                        'Array of the multiple `valueNames` for the attribute specificied.',
                      ),
                    )
                      .array()
                      .describe('Values of the atttribute specified.'),
                    required: type('boolean').describe(
                      'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                    ),
                  }).describe('Specifications of children categories.'),
                )
                  .array()
                  .describe('Specifications for the Product or SKU'),
              }),
            )
              .array()
              .describe(
                'Array with children categories in the marketplace, and their information.',
              ),
            'id?': type('string').describe('ID of the parent category in the marketplace.'),
            'name?': type('string').describe('Name of the parent category in the marketplace.'),
          }),
        )
          .array()
          .describe('Array with Marketplace parent categories and their information.'),
        name: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegister: t.procedure
    .input(
      type({
        an: 'string',
        'CategoryTreeProcessingNotificationEndpoint?': type('string').describe(
          "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
        ),
        categoryTreeEndPoint: type('string').describe(
          'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
        ),
        displayName: type('string').describe(
          'Marketplace Name, that will be displayed in VTEX Mapper.',
        ),
        mappingEndPoint: type('string').describe(
          'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
        ),
        properties: type({ allowsRemap: 'unknown' }).describe(
          'Refers to the `allowsRemap` property.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
