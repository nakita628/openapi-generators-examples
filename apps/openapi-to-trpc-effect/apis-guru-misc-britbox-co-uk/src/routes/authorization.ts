import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessTokenSchema, DeviceAuthorizationCodeSchema } from '../components'

const t = initTRPC.create()

export const authorizationRouter = t.router({
  postAuthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          cookieType: Schema.optionalKey(
            Schema.Literals(['Session', 'Persistent']).annotate({
              description:
                "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
            }),
          ),
          email: Schema.String.annotate({ description: 'The email associated with the account.' }),
          password: Schema.String.annotate({
            description: 'The password associated with the account.',
          }),
          scopes: Schema.Array(
            Schema.Literals(['Catalog', 'Commerce', 'Settings', 'Playback']),
          ).annotate({
            description:
              'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          code: Schema.String.annotate({ description: 'The generated device authorization code.' }),
          id: Schema.String.annotate({
            description: 'The unique identifier for the device e.g. serial number.',
          }),
          scopes: Schema.Array(
            Schema.Literals(['Catalog', 'Commerce', 'Settings', 'Playback']),
          ).annotate({ description: 'The scope(s) of the token(s) required.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationDeviceCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          id: Schema.String.annotate({
            description: 'The unique identifier for this device e.g. serial number.',
          }),
          name: Schema.String.annotate({
            description: 'A human recognisable name for this device.',
          }),
          type: Schema.String.annotate({ description: 'The device type e.g. web_browser.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceAuthorizationCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          cookieType: Schema.optionalKey(
            Schema.Literals(['Session', 'Persistent']).annotate({
              description:
                "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
            }),
          ),
          pin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The pin associated with this profile, if any.',
            }),
          ),
          profileId: Schema.String.annotate({
            description: 'The id of the profile the token should grant access rights to.',
          }),
          scopes: Schema.Array(Schema.Literals(['Catalog', 'Commerce', 'Settings'])).annotate({
            description: 'The scope(s) of the token(s) required.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          cookieType: Schema.optionalKey(
            Schema.Literals(['Session', 'Persistent']).annotate({
              description:
                "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
            }),
          ),
          token: Schema.String.annotate({ description: 'The token to refresh.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthorizationSso: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          cookieType: Schema.optionalKey(
            Schema.Literals(['Session', 'Persistent']).annotate({
              description:
                "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
            }),
          ),
          linkAccounts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
            }),
          ),
          provider: Schema.Literal('Facebook').annotate({
            description: 'The third party single-sign-on provider.',
          }),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.Literals(['Catalog', 'Commerce', 'Settings', 'Playback'])).annotate(
              {
                description:
                  'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
              },
            ),
          ),
          token: Schema.String.annotate({
            description:
              'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
