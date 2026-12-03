import { Elysia, t } from 'elysia'
import { ActionEnablevolumeioModel } from './model'

export const actionEnablevolumeio = new Elysia()
  .get('/#Action=EnableVolumeIO', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablevolumeioModel.GET_EnableVolumeIOQuery,
    headers: ActionEnablevolumeioModel.GET_EnableVolumeIOHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
      operationId: 'GET_EnableVolumeIO',
    },
  })
  .post('/#Action=EnableVolumeIO', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablevolumeioModel.POST_EnableVolumeIOQuery,
    headers: ActionEnablevolumeioModel.POST_EnableVolumeIOHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Enables I/O operations for a volume that had I/O operations disabled because the data on the volume was potentially inconsistent.',
      operationId: 'POST_EnableVolumeIO',
    },
  })
