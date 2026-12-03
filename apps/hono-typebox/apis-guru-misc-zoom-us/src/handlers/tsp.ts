import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const tspHandler = new Hono()
  .get('/tsp', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tsp',
    tbValidator(
      'json',
      Type.Object({
        dial_in_number_unrestricted: Type.Optional(
          Type.Boolean({
            description:
              "Control restriction on account users adding a TSP number outside of account's dial in numbers.",
          }),
        ),
        enable: Type.Optional(
          Type.Boolean({ description: 'Enable 3rd party audio conferencing for account users' }),
        ),
        master_account_setting_extended: Type.Optional(
          Type.Boolean({
            description:
              'For master account, extend its TSP setting to all sub accounts. For sub account, extend TSP setting from master account.',
          }),
        ),
        modify_credential_forbidden: Type.Optional(
          Type.Boolean({
            description:
              'Control restriction on account users being able to modify their TSP credentials.',
          }),
        ),
        tsp_bridge: Type.Optional(
          Type.Union([Type.Literal('US_TSP_TB'), Type.Literal('EU_TSP_TB')], {
            description: 'Telephony bridge',
          }),
        ),
        tsp_enabled: Type.Optional(
          Type.Boolean({
            description:
              'Enable TSP feature for account. This has to be enabled to use any other tsp settings/features.',
          }),
        ),
        tsp_provider: Type.Optional(
          Type.String({ description: '3rd party audio conferencing provider' }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        dial_in_number_unrestricted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        enable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        master_account_setting_extended: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        modify_credential_forbidden: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tsp_bridge: Type.Optional(
          Type.Union([Type.Literal('US_TSP_TB'), Type.Literal('EU_TSP_TB')], {
            description: 'Telephony bridge',
          }),
        ),
        tsp_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tsp_provider: Type.Optional(
          Type.String({ description: '3rd party audio conferencing provider' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
