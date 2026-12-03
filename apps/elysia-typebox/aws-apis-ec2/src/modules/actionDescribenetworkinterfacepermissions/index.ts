import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribenetworkinterfacepermissionsModel } from './model'

export const actionDescribenetworkinterfacepermissions = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeNetworkInterfacePermissions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribenetworkinterfacepermissionsModel.GET_DescribeNetworkInterfacePermissionsQuery,
    headers:
      ActionDescribenetworkinterfacepermissionsModel.GET_DescribeNetworkInterfacePermissionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the permissions for your network interfaces. ',
      operationId: 'GET_DescribeNetworkInterfacePermissions',
    },
  })
  .post('/#Action=DescribeNetworkInterfacePermissions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribenetworkinterfacepermissionsModel.POST_DescribeNetworkInterfacePermissionsQuery,
    headers:
      ActionDescribenetworkinterfacepermissionsModel.POST_DescribeNetworkInterfacePermissionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the permissions for your network interfaces. ',
      operationId: 'POST_DescribeNetworkInterfacePermissions',
    },
  })
