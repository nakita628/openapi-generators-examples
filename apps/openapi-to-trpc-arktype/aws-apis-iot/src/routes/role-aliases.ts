import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateRoleAliasResponseSchema,
  DeleteRoleAliasResponseSchema,
  DescribeRoleAliasResponseSchema,
  ListRoleAliasesResponseSchema,
  TagSchema,
  UpdateRoleAliasResponseSchema,
} from '../components'

const t = initTRPC.create()

export const roleAliasesRouter = t.router({
  getRoleAliasesRoleAlias: t.procedure
    .input(
      type({
        roleAlias: type('string')
          .and(/[\w=,@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeRoleAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRoleAliasesRoleAlias: t.procedure
    .input(
      type({
        roleAlias: type('string')
          .and(/[\w=,@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'roleArn?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The role ARN.'),
        'credentialDurationSeconds?': type(
          'number.integer >= 900 & number.integer <= 43200',
        ).describe(
          '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
        ),
      }),
    )
    .output(UpdateRoleAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleAliasesRoleAlias: t.procedure
    .input(
      type({
        roleAlias: type('string')
          .and(/[\w=,@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The role ARN.'),
        'credentialDurationSeconds?': type(
          'number.integer >= 900 & number.integer <= 43200',
        ).describe(
          '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
        ),
        'tags?': type(TagSchema)
          .array()
          .describe(
            '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
      }),
    )
    .output(CreateRoleAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleAliasesRoleAlias: t.procedure
    .input(
      type({
        roleAlias: type('string')
          .and(/[\w=,@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteRoleAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleAliases: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'isAscendingOrder?': 'boolean',
      }),
    )
    .output(ListRoleAliasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
