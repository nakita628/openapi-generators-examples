import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiAppCreateRequestSchema,
  ApiAppGetResponseSchema,
  ApiAppListResponseSchema,
  SubOAuthSchema,
  SubOptionsSchema,
  SubWhiteLabelingOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const apiAppRouter = t.router({
  postApiApp: t.procedure
    .input(ApiAppCreateRequestSchema)
    .output(ApiAppGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppClientId: t.procedure
    .input(type({ client_id: 'string' }))
    .output(ApiAppGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppClientId: t.procedure
    .input(
      type({
        client_id: 'string',
        'callback_url?': type('string').describe(
          'The URL at which the API App should receive event callbacks.',
        ),
        'custom_logo_file?': type('File').describe(
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
        ),
        'domains?': type('string[]')
          .and(type('unknown[] <= 10'))
          .describe('The domain names the ApiApp will be associated with.'),
        'name?': type('string').describe('The name you want to assign to the ApiApp.'),
        'oauth?': SubOAuthSchema,
        'options?': SubOptionsSchema,
        'white_labeling_options?': SubWhiteLabelingOptionsSchema,
      }),
    )
    .output(ApiAppGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppClientId: t.procedure.input(type({ client_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAppList: t.procedure
    .input(type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(ApiAppListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
