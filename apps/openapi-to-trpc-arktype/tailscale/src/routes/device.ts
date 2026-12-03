import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeviceInviteSchema,
  DevicePostureAttributesSchema,
  DeviceRoutesSchema,
  DeviceSchema,
} from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceDeviceId: t.procedure
    .input(type({ deviceId: 'string', 'fields?': "'all' | 'default'" }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceDeviceId: t.procedure.input(type({ deviceId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeviceDeviceIdExpire: t.procedure.input(type({ deviceId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeviceDeviceIdRoutes: t.procedure
    .input(type({ deviceId: 'string' }))
    .output(DeviceRoutesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdRoutes: t.procedure
    .input(
      type({
        deviceId: 'string',
        'routes?': type('string[]').describe('The new list of enabled subnet routes.\n'),
      }),
    )
    .output(DeviceRoutesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdAuthorized: t.procedure
    .input(
      type({
        deviceId: 'string',
        authorized: type('boolean').describe(
          '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdName: t.procedure
    .input(
      type({
        deviceId: 'string',
        name: type('string').describe(
          'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdTags: t.procedure
    .input(
      type({
        deviceId: 'string',
        'tags?': type('string[]').describe('The new list of tags for the device.\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdKey: t.procedure
    .input(
      type({
        deviceId: 'string',
        keyExpiryDisabled: type('boolean').describe(
          "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdIp: t.procedure
    .input(
      type({
        deviceId: 'string',
        ipv4: type('string').describe('The new IPv4 address for the device.\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdAttributes: t.procedure
    .input(type({ deviceId: 'string' }))
    .output(DevicePostureAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdAttributesAttributeKey: t.procedure
    .input(
      type({
        deviceId: 'string',
        attributeKey: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'value?': type('string | number | boolean').describe(
          'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
        ),
        'expiry?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
        ),
        'comment?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
          ),
      }),
    )
    .output(DevicePostureAttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceDeviceIdAttributesAttributeKey: t.procedure
    .input(
      type({
        deviceId: 'string',
        attributeKey: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdDeviceInvites: t.procedure
    .input(type({ deviceId: 'string' }))
    .output(type(DeviceInviteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdDeviceInvites: t.procedure
    .input(
      type({
        deviceId: 'string',
        body: type(
          type({
            'multiUse?': type('boolean').describe(
              'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
            ),
            'allowExitNode?': type('boolean').describe(
              'Whether the invited user can use the device as an exit node when it advertises as one.\n',
            ),
            'email?': type('string').describe(
              "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
            ),
          }),
        ).array(),
      }),
    )
    .output(type(DeviceInviteSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
