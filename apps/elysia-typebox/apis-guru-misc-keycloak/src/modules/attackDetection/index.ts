import { Elysia, t } from 'elysia'
import { AttackDetectionModel } from './model'

export const attackDetection = new Elysia()
  .delete('/:realm/attack-detection/brute-force/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttackDetectionModel.deleteByRealmAttackDetectionBruteForceUsersParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for all users   This can release temporary disabled users',
      operationId: 'deleteByRealmAttackDetectionBruteForceUsers',
    },
  })
  .get('/:realm/attack-detection/brute-force/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttackDetectionModel.getByRealmAttackDetectionBruteForceUsersByUserIdParams,
    response: {
      '2XX': AttackDetectionModel.getByRealmAttackDetectionBruteForceUsersByUserIdResponse2XX,
    },
    detail: {
      tags: ['Attack Detection'],
      summary: 'Get status of a username in brute force detection',
      operationId: 'getByRealmAttackDetectionBruteForceUsersByUserId',
    },
  })
  .delete('/:realm/attack-detection/brute-force/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttackDetectionModel.deleteByRealmAttackDetectionBruteForceUsersByUserIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Attack Detection'],
      summary:
        'Clear any user login failures for the user   This can release temporary disabled user',
      operationId: 'deleteByRealmAttackDetectionBruteForceUsersByUserId',
    },
  })
