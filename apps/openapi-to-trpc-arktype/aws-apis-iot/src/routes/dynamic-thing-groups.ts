import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttributePayloadSchema,
  CreateDynamicThingGroupResponseSchema,
  DeleteDynamicThingGroupResponseSchema,
  TagSchema,
  ThingGroupDescriptionSchema,
  UpdateDynamicThingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dynamicThingGroupsRouter = t.router({
  postDynamicThingGroupsThingGroupName: t.procedure
    .input(
      type({
        thingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'thingGroupProperties?': type({
          'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
            type('unknown').describe('The thing group description.'),
          ),
          'attributePayload?': type(AttributePayloadSchema).and(
            type('unknown').describe('The thing group attributes in JSON format.'),
          ),
        }).describe('Thing group properties.'),
        'indexName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          ),
        queryString: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
          ),
        'queryVersion?': type('string').describe(
          '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        ),
        'tags?': type(TagSchema)
          .array()
          .describe('Metadata which can be used to manage the dynamic thing group.'),
      }),
    )
    .output(CreateDynamicThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDynamicThingGroupsThingGroupName: t.procedure
    .input(
      type({
        thingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'expectedVersion?': 'number.integer',
      }),
    )
    .output(DeleteDynamicThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDynamicThingGroupsThingGroupName: t.procedure
    .input(
      type({
        thingGroupName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        thingGroupProperties: type({
          'thingGroupDescription?': type(ThingGroupDescriptionSchema).and(
            type('unknown').describe('The thing group description.'),
          ),
          'attributePayload?': type(AttributePayloadSchema).and(
            type('unknown').describe('The thing group attributes in JSON format.'),
          ),
        }).describe('Thing group properties.'),
        'expectedVersion?': type('number.integer').describe(
          'The expected version of the dynamic thing group to update.',
        ),
        'indexName?': type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          ),
        'queryString?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The dynamic thing group search query string to update.'),
        'queryVersion?': type('string').describe(
          '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
        ),
      }),
    )
    .output(UpdateDynamicThingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
