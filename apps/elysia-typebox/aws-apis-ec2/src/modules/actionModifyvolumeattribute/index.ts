import { Elysia, t } from 'elysia'
import { BooleanSchema } from '../../components/schemas'
import { ActionModifyvolumeattributeModel } from './model'

export const actionModifyvolumeattribute = new Elysia()
  .model({ Boolean: BooleanSchema })
  .get('/#Action=ModifyVolumeAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvolumeattributeModel.GET_ModifyVolumeAttributeQuery,
    headers: ActionModifyvolumeattributeModel.GET_ModifyVolumeAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies a volume attribute.</p> <p>By default, all I/O operations for the volume are suspended when the data on the volume is determined to be potentially inconsistent, to prevent undetectable, latent data corruption. The I/O access to the volume can be resumed by first enabling I/O access and then checking the data consistency on your volume.</p> <p>You can change the default behavior to resume I/O operations. We recommend that you change this only for boot volumes or for volumes that are stateless or disposable.</p>',
      operationId: 'GET_ModifyVolumeAttribute',
    },
  })
  .post('/#Action=ModifyVolumeAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvolumeattributeModel.POST_ModifyVolumeAttributeQuery,
    headers: ActionModifyvolumeattributeModel.POST_ModifyVolumeAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies a volume attribute.</p> <p>By default, all I/O operations for the volume are suspended when the data on the volume is determined to be potentially inconsistent, to prevent undetectable, latent data corruption. The I/O access to the volume can be resumed by first enabling I/O access and then checking the data consistency on your volume.</p> <p>You can change the default behavior to resume I/O operations. We recommend that you change this only for boot volumes or for volumes that are stateless or disposable.</p>',
      operationId: 'POST_ModifyVolumeAttribute',
    },
  })
