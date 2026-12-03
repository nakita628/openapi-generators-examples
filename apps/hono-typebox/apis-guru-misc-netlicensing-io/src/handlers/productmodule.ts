import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productmoduleHandler = new Hono()
  .get('/productmodule', (c) => { throw new Error('Not implemented') })
  .post(
    '/productmodule',
    tbValidator(
      'form',
      Type.Object({
        active: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        licenseTemplate: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.Union([Type.Literal('TIMEVOLUME'), Type.Literal('FEATURE')], {
                default: 'TIMEVOLUME',
              }),
            ),
            { description: "License Template. Mandatory for 'Try &amp; Buy' licensing model." },
          ),
        ),
        licensingModel: Type.String({
          description:
            'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
        }),
        maxCheckoutValidity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.String({
          description:
            'Product Module name that is visible to the end customers in NetLicensing Shop.',
        }),
        nodeSecretMode: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.Union([Type.Literal('PREDEFINED'), Type.Literal('CLIENT')], {
                default: 'PREDEFINED',
              }),
            ),
            { description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." },
          ),
        ),
        number: Type.Optional(
          Type.String({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
          }),
        ),
        productNumber: Type.String({
          description:
            'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
        }),
        redThreshold: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        yellowThreshold: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/productmodule/:productModuleNumber',
    tbValidator('param', Type.Object({ productModuleNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/productmodule/:productModuleNumber',
    tbValidator('param', Type.Object({ productModuleNumber: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        licenseTemplate: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.Union([Type.Literal('TIMEVOLUME'), Type.Literal('FEATURE')], {
                default: 'TIMEVOLUME',
              }),
            ),
            { description: "License Template. Mandatory for 'Try &amp; Buy' licensing model." },
          ),
        ),
        licensingModel: Type.Optional(
          Type.String({
            description:
              'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
          }),
        ),
        maxCheckoutValidity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Product Module name that is visible to the end customers in NetLicensing Shop.',
          }),
        ),
        nodeSecretMode: Type.Optional(
          Type.Array(
            Type.Optional(
              Type.Union([Type.Literal('PREDEFINED'), Type.Literal('CLIENT')], {
                default: 'PREDEFINED',
              }),
            ),
            { description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." },
          ),
        ),
        number: Type.Optional(Type.String({ description: 'New Product Module number (update).' })),
        redThreshold: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        yellowThreshold: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/productmodule/:productModuleNumber',
    tbValidator('param', Type.Object({ productModuleNumber: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        forceCascade: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
