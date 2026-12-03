import { Elysia } from 'elysia'
import {
  KeysMetadataRepresentationSchema,
  KeysMetadataRepresentationKeyMetadataRepresentationSchema,
} from '../../components/schemas'
import { KeysModel } from './model'

export const keys = new Elysia()
  .model({
    KeysMetadataRepresentation: KeysMetadataRepresentationSchema,
    KeysMetadataRepresentationKeyMetadataRepresentation:
      KeysMetadataRepresentationKeyMetadataRepresentationSchema,
  })
  .get('/:realm/keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.getByRealmKeysParams,
    response: { '2XX': 'KeysMetadataRepresentation' },
    detail: { tags: ['Key'], operationId: 'getByRealmKeys' },
  })
