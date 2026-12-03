import { Elysia, t } from 'elysia'
import {
  ApplicationSchema,
  DeploymentSchema,
  FlavorSchema,
  InstanceSchema,
  MapSchema,
  UserSchema,
  VariantSchema,
  VhostSchema,
  WannabeUserSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Application: ApplicationSchema,
    Deployment: DeploymentSchema,
    Flavor: FlavorSchema,
    Instance: InstanceSchema,
    Map: MapSchema,
    User: UserSchema,
    Variant: VariantSchema,
    Vhost: VhostSchema,
    WannabeUser: WannabeUserSchema,
  })
  .post('/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsersModel.postUsersQuery,
    body: 'WannabeUser',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'users'], operationId: 'postUsers' },
  })
  .get('/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersIdParams,
    response: { 200: 'User' },
    detail: { tags: ['all', 'users'], operationId: 'getUsersId' },
  })
  .get('/users/:userId/applications', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersIdApplicationsParams,
    response: { 200: UsersModel.getUsersIdApplicationsResponse200 },
    detail: { tags: ['all', 'applications', 'users'], operationId: 'getUsersIdApplications' },
  })
  .get('/users/:userId/git-info', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersUserIdGitInfoParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'users'], operationId: 'getUsersUserIdGitInfo' },
  })
