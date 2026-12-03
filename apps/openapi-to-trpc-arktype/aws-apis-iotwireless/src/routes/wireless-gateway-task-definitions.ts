import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateWirelessGatewayTaskDefinitionResponseSchema,
  DeleteWirelessGatewayTaskDefinitionResponseSchema,
  GetWirelessGatewayTaskDefinitionResponseSchema,
  ListWirelessGatewayTaskDefinitionsResponseSchema,
  LoRaWANUpdateGatewayTaskCreateSchema,
  TagSchema,
  UpdateDataSourceSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessGatewayTaskDefinitionsRouter = t.router({
  getWirelessGatewayTaskDefinitions: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'taskDefinitionType?': "'UPDATE'",
      }),
    )
    .output(ListWirelessGatewayTaskDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessGatewayTaskDefinitions: t.procedure
    .input(
      type({
        AutoCreateTasks: type('boolean').describe(
          'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
        ),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The name of the new resource.'),
        'Update?': type({
          'UpdateDataSource?': type(UpdateDataSourceSchema).and(
            type('unknown').describe('The link to the S3 bucket.'),
          ),
          'UpdateDataRole?': type(UpdateDataSourceSchema).and(
            type('unknown').describe('The IAM role used to read data from the S3 bucket.'),
          ),
          'LoRaWAN?': type(LoRaWANUpdateGatewayTaskCreateSchema).and(
            type('unknown').describe('The properties that relate to the LoRaWAN wireless gateway.'),
          ),
        }).describe('UpdateWirelessGatewayTaskCreate object.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
      }),
    )
    .output(CreateWirelessGatewayTaskDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewayTaskDefinitionsId: t.procedure
    .input(
      type({
        Id: type('string')
          .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(GetWirelessGatewayTaskDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewayTaskDefinitionsId: t.procedure
    .input(
      type({
        Id: type('string')
          .and(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(DeleteWirelessGatewayTaskDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
