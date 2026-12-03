import { Elysia } from 'elysia'
import {
  DfsSlatePlayerOwnershipProjectionSchema,
  DfsSlateWithOwnershipProjectionSchema,
} from '../../components/schemas'
import { DfsslateownershipprojectionsbyslateidModel } from './model'

export const dfsslateownershipprojectionsbyslateid = new Elysia()
  .model({
    DfsSlatePlayerOwnershipProjection: DfsSlatePlayerOwnershipProjectionSchema,
    DfsSlateWithOwnershipProjection: DfsSlateWithOwnershipProjectionSchema,
  })
  .get('/:format/DfsSlateOwnershipProjectionsBySlateID/:slateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DfsslateownershipprojectionsbyslateidModel.DfsSlateOwnershipProjectionsBySlateidParams,
    response: { 200: 'DfsSlateWithOwnershipProjection' },
    detail: {
      tags: [],
      summary: 'DFS Slate Ownership Projections by SlateID',
      description:
        'Slate Ownership Projections for a specific slate. Projections are for GPP format ownership. Will return an empty list if the slate is not yet projected or not a slate we have projections for.',
      operationId: 'DfsSlateOwnershipProjectionsBySlateid',
    },
  })
