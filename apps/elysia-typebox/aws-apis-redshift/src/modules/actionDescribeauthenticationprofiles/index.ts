import { Elysia, t } from 'elysia'
import { ActionDescribeauthenticationprofilesModel } from './model'

export const actionDescribeauthenticationprofiles = new Elysia()
  .get('/#Action=DescribeAuthenticationProfiles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeauthenticationprofilesModel.GET_DescribeAuthenticationProfilesQuery,
    headers: ActionDescribeauthenticationprofilesModel.GET_DescribeAuthenticationProfilesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Describes an authentication profile.',
      operationId: 'GET_DescribeAuthenticationProfiles',
    },
  })
  .post('/#Action=DescribeAuthenticationProfiles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeauthenticationprofilesModel.POST_DescribeAuthenticationProfilesQuery,
    headers: ActionDescribeauthenticationprofilesModel.POST_DescribeAuthenticationProfilesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Describes an authentication profile.',
      operationId: 'POST_DescribeAuthenticationProfiles',
    },
  })
