import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TxContentSchema)) },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TxContentUtxoSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TxContentStakeAddrSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(TxContentDelegationsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(TxContentWithdrawalsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TxContentMirsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TxContentPoolCertsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(TxContentPoolRetiresSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TxContentMetadataSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(TxContentMetadataCborSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TxContentRedeemersSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(TxContentRequiredSignersSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TxContentCborSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
