import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponsePublicCrmObjectTagNoPagingSchema,
  PublicAndFilterBranchSchema,
  PublicAssociationFilterBranchSchema,
  PublicCrmObjectTagSchema,
  PublicNotAllFilterBranchSchema,
  PublicNotAnyFilterBranchSchema,
  PublicOrFilterBranchSchema,
  PublicRestrictedFilterBranchSchema,
  PublicUnifiedEventsFilterBranchSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjectTags202609ObjectTypeId: t.procedure
    .input(type({ objectTypeId: 'string' }))
    .output(CollectionResponsePublicCrmObjectTagNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectTags202609ObjectTypeId: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        color: type('string').describe(
          'The color associated with the CRM object tag. It is a string value.',
        ),
        'description?': type('string').describe(
          'A string providing additional information about the CRM object tag.',
        ),
        displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer indicating the order in which the tag should be displayed.',
        ),
        filterBranch: type(
          type(
            type(
              type(
                type(type(PublicOrFilterBranchSchema).or(PublicAndFilterBranchSchema)).or(
                  PublicNotAllFilterBranchSchema,
                ),
              ).or(PublicNotAnyFilterBranchSchema),
            ).or(PublicRestrictedFilterBranchSchema),
          ).or(PublicUnifiedEventsFilterBranchSchema),
        )
          .or(PublicAssociationFilterBranchSchema)
          .describe(
            'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
          ),
        filterPipelineIds: type('string[]').describe(
          'An array of strings representing the IDs of the pipelines to which the tag applies.',
        ),
        name: type('string').describe('The name of the CRM object tag. It is a string value.'),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        tagId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        tagId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        color: type('string').describe(
          'A string specifying the color associated with the CRM object tag.',
        ),
        'description?': type('string').describe(
          'A string providing a description of the CRM object tag.',
        ),
        filterBranch: type(
          type(
            type(
              type(
                type(type(PublicOrFilterBranchSchema).or(PublicAndFilterBranchSchema)).or(
                  PublicNotAllFilterBranchSchema,
                ),
              ).or(PublicNotAnyFilterBranchSchema),
            ).or(PublicRestrictedFilterBranchSchema),
          ).or(PublicUnifiedEventsFilterBranchSchema),
        )
          .or(PublicAssociationFilterBranchSchema)
          .describe(
            'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
          ),
        filterPipelineIds: type('string[]').describe(
          'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
        ),
        name: type('string').describe('A string representing the name of the CRM object tag.'),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        tagId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      type({
        objectTypeId: 'string',
        tagId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        color: type({}).describe('An object representing the new color for the CRM object tag.'),
        description: type({}).describe(
          'An object representing the new description for the CRM object tag.',
        ),
        filterBranch: type({}).describe(
          'An object representing the new filter branch for the CRM object tag.',
        ),
        filterPipelineIds: type({}).describe(
          'An object representing the new set of pipeline IDs associated with the CRM object tag.',
        ),
        name: type({}).describe('An object representing the new name for the CRM object tag.'),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
