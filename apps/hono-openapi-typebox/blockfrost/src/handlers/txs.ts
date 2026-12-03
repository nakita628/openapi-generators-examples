import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TxContentSchema,
  TxContentUtxoSchema,
  TxContentStakeAddrSchema,
  TxContentDelegationsSchema,
  TxContentWithdrawalsSchema,
  TxContentMirsSchema,
  TxContentPoolCertsSchema,
  TxContentPoolRetiresSchema,
  TxContentMetadataSchema,
  TxContentMetadataCborSchema,
  TxContentRedeemersSchema,
  TxContentRequiredSignersSchema,
  TxContentCborSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const txsHandler = new Hono()
  .get(
    '/txs/:hash',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Specific transaction',
      description: 'Return content of the requested transaction.',
      responses: {
        '200': {
          description: 'Return the contents of the transaction.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TxContentSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/utxos',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction UTXOs',
      description: 'Return the inputs and UTXOs of the specific transaction.',
      responses: {
        '200': {
          description: 'Return the contents of the transaction.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TxContentUtxoSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/stakes',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake addresses certificates',
      description:
        'Obtain information about (de)registration of stake addresses within a transaction.\n',
      responses: {
        '200': {
          description:
            'Obtain information about (de)registration of stake addresses within a transaction.\n',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TxContentStakeAddrSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/delegations',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction delegation certificates',
      description: 'Obtain information about delegation certificates of a specific transaction.\n',
      responses: {
        '200': {
          description: 'Obtain information about delegation certificates of a specific transaction',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TxContentDelegationsSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/withdrawals',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction withdrawal',
      description: 'Obtain information about withdrawals of a specific transaction.',
      responses: {
        '200': {
          description: 'Obtain information about withdrawals of a specific transaction.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TxContentWithdrawalsSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/mirs',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction MIRs',
      description:
        'Obtain information about Move Instantaneous Rewards (MIRs) of a specific transaction.',
      responses: {
        '200': {
          description:
            'Obtain information about Move Instantaneous Rewards (MIRs) of a specific transaction.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TxContentMirsSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/pool_updates',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake pool registration and update certificates',
      description:
        'Obtain information about stake pool registration and update certificates of a specific transaction.\n',
      responses: {
        '200': {
          description: 'Obtain information about stake pool certificates of a specific transaction',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TxContentPoolCertsSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/pool_retires',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake pool retirement certificates',
      description:
        'Obtain information about stake pool retirements within a specific transaction.\n',
      responses: {
        '200': {
          description:
            'Obtain information about stake pool retirements within a specific transaction.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TxContentPoolRetiresSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/metadata',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction metadata',
      description: 'Obtain the transaction metadata.',
      responses: {
        '200': {
          description: 'Obtain metadata information associated with a specific transaction.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TxContentMetadataSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/metadata/cbor',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction metadata in CBOR',
      description: 'Obtain the transaction metadata in CBOR.',
      responses: {
        '200': {
          description: 'Obtain metadata information associated with a specific transaction.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TxContentMetadataCborSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/redeemers',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction redeemers',
      description: 'Obtain the transaction redeemers.',
      responses: {
        '200': {
          description: 'Obtain information about redeemers within a specific transaction.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TxContentRedeemersSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/required_signers',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction required signers',
      description: 'Obtain the extra transaction witnesses.',
      responses: {
        '200': {
          description: 'Query required signers (extra transaction witnesses)',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TxContentRequiredSignersSchema)),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/txs/:hash/cbor',
    describeRoute({
      tags: ['Cardano » Transactions'],
      summary: 'Transaction CBOR',
      description: 'Obtain the CBOR serialized transaction',
      responses: {
        '200': {
          description: 'Query transaction CBOR',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TxContentCborSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hash: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
