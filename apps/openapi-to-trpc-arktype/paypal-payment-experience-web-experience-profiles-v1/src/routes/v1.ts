import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FlowConfigSchema,
  InputFieldsSchema,
  PatchRequestSchema,
  PresentationSchema,
  WebProfileListSchema,
  WebProfileSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1PaymentExperienceWebProfiles: t.procedure.output(WebProfileListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PaymentExperienceWebProfiles: t.procedure
    .input(WebProfileSchema)
    .output(WebProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentExperienceWebProfilesId: t.procedure
    .input(type({ id: 'string' }))
    .output(WebProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentExperienceWebProfilesId: t.procedure
    .input(
      type({
        id: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The web experience profile name. Must be unique for a set of profiles for a merchant.',
          ),
        'temporary?': type('boolean').describe(
          'Indicates whether the profile persists for three hours or permanently. To persist the profile permanently, set to `false`. To persist the profile for three hours, set to `true`.',
        ),
        'flow_config?': FlowConfigSchema,
        'input_fields?': InputFieldsSchema,
        'presentation?': PresentationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentExperienceWebProfilesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PaymentExperienceWebProfilesId: t.procedure
    .input(type({ id: 'string', body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
