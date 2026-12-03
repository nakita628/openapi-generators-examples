import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateThingTypeResponseSchema,
  DeleteThingTypeResponseSchema,
  DeprecateThingTypeResponseSchema,
  DescribeThingTypeResponseSchema,
  ListThingTypesResponseSchema,
  SearchableAttributesSchema,
  TagSchema,
  ThingTypeDescriptionSchema,
} from '../components'

const t = initTRPC.create()

export const thingTypesRouter = t.router({
  getThingTypesThingTypeName: t.procedure
    .input(
      type({
        thingTypeName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeThingTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingTypesThingTypeName: t.procedure
    .input(
      type({
        thingTypeName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'thingTypeProperties?': type({
          'thingTypeDescription?': type(ThingTypeDescriptionSchema).and(
            type('unknown').describe('The description of the thing type.'),
          ),
          'searchableAttributes?': type(SearchableAttributesSchema).and(
            type('unknown').describe('A list of searchable thing attribute names.'),
          ),
        }).describe(
          'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
        ),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata which can be used to manage the thing type.'),
      }),
    )
    .output(CreateThingTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteThingTypesThingTypeName: t.procedure
    .input(
      type({
        thingTypeName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteThingTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postThingTypesThingTypeNameDeprecate: t.procedure
    .input(
      type({
        thingTypeName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'undoDeprecate?': type('boolean').describe(
          'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
        ),
      }),
    )
    .output(DeprecateThingTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThingTypes: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'thingTypeName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(ListThingTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
