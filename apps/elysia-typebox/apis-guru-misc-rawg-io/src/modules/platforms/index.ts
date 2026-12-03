import { Elysia } from 'elysia'
import {
  PlatformSchema,
  PlatformParentSingleSchema,
  PlatformSingleSchema,
} from '../../components/schemas'
import { PlatformsModel } from './model'

export const platforms = new Elysia()
  .model({
    Platform: PlatformSchema,
    PlatformParentSingle: PlatformParentSingleSchema,
    PlatformSingle: PlatformSingleSchema,
  })
  .get('/platforms', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformsModel.platforms_listQuery,
    response: { 200: PlatformsModel.platforms_listResponse200 },
    detail: {
      tags: ['platforms'],
      summary: 'Get a list of video game platforms.',
      operationId: 'platforms_list',
    },
  })
  .get('/platforms/lists/parents', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformsModel.platforms_lists_parents_listQuery,
    response: { 200: PlatformsModel.platforms_lists_parents_listResponse200 },
    detail: {
      tags: ['platforms'],
      summary: 'Get a list of parent platforms.',
      description: 'For instance, for PS2 and PS4 the “parent platform” is PlayStation.',
      operationId: 'platforms_lists_parents_list',
    },
  })
  .get('/platforms/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformsModel.platforms_readParams,
    response: { 200: 'PlatformSingle' },
    detail: {
      tags: ['platforms'],
      summary: 'Get details of the platform.',
      operationId: 'platforms_read',
    },
  })
