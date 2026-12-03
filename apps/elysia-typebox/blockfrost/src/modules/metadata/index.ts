import { Elysia } from 'elysia'
import {
  TxMetadataLabelCborSchema,
  TxMetadataLabelJsonSchema,
  TxMetadataLabelsSchema,
} from '../../components/schemas'
import { MetadataModel } from './model'

export const metadata = new Elysia()
  .model({
    TxMetadataLabelCbor: TxMetadataLabelCborSchema,
    TxMetadataLabelJson: TxMetadataLabelJsonSchema,
    TxMetadataLabels: TxMetadataLabelsSchema,
  })
  .get('/metadata/txs/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataModel.getMetadataTxsLabelsQuery,
    response: {
      200: 'TxMetadataLabels',
      400: MetadataModel.getMetadataTxsLabelsResponse400,
      403: MetadataModel.getMetadataTxsLabelsResponse403,
      404: MetadataModel.getMetadataTxsLabelsResponse404,
      418: MetadataModel.getMetadataTxsLabelsResponse418,
      429: MetadataModel.getMetadataTxsLabelsResponse429,
      500: MetadataModel.getMetadataTxsLabelsResponse500,
    },
    detail: {
      tags: ['Cardano » Metadata'],
      summary: 'Transaction metadata labels',
      description: 'List of all used transaction metadata labels.\n',
      operationId: 'getMetadataTxsLabels',
    },
  })
  .get('/metadata/txs/labels/:label', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.getMetadataTxsLabelsByLabelParams,
    query: MetadataModel.getMetadataTxsLabelsByLabelQuery,
    response: {
      200: 'TxMetadataLabelJson',
      400: MetadataModel.getMetadataTxsLabelsByLabelResponse400,
      403: MetadataModel.getMetadataTxsLabelsByLabelResponse403,
      404: MetadataModel.getMetadataTxsLabelsByLabelResponse404,
      418: MetadataModel.getMetadataTxsLabelsByLabelResponse418,
      429: MetadataModel.getMetadataTxsLabelsByLabelResponse429,
      500: MetadataModel.getMetadataTxsLabelsByLabelResponse500,
    },
    detail: {
      tags: ['Cardano » Metadata'],
      summary: 'Transaction metadata content in JSON',
      description: 'Transaction metadata per label.',
      operationId: 'getMetadataTxsLabelsByLabel',
    },
  })
  .get('/metadata/txs/labels/:label/cbor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.getMetadataTxsLabelsByLabelCborParams,
    query: MetadataModel.getMetadataTxsLabelsByLabelCborQuery,
    response: {
      200: 'TxMetadataLabelCbor',
      400: MetadataModel.getMetadataTxsLabelsByLabelCborResponse400,
      403: MetadataModel.getMetadataTxsLabelsByLabelCborResponse403,
      404: MetadataModel.getMetadataTxsLabelsByLabelCborResponse404,
      418: MetadataModel.getMetadataTxsLabelsByLabelCborResponse418,
      429: MetadataModel.getMetadataTxsLabelsByLabelCborResponse429,
      500: MetadataModel.getMetadataTxsLabelsByLabelCborResponse500,
    },
    detail: {
      tags: ['Cardano » Metadata'],
      summary: 'Transaction metadata content in CBOR',
      description: 'Transaction metadata per label.',
      operationId: 'getMetadataTxsLabelsByLabelCbor',
    },
  })
