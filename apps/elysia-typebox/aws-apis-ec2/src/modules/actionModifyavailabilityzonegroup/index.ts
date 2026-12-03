import { Elysia, t } from 'elysia'
import { ActionModifyavailabilityzonegroupModel } from './model'

export const actionModifyavailabilityzonegroup = new Elysia()
  .get('/#Action=ModifyAvailabilityZoneGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyavailabilityzonegroupModel.GET_ModifyAvailabilityZoneGroupQuery,
    headers: ActionModifyavailabilityzonegroupModel.GET_ModifyAvailabilityZoneGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes the opt-in status of the Local Zone and Wavelength Zone group for your account.</p> <p>Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeAvailabilityZones.html"> DescribeAvailabilityZones</a> to view the value for <code>GroupName</code>.</p>',
      operationId: 'GET_ModifyAvailabilityZoneGroup',
    },
  })
  .post('/#Action=ModifyAvailabilityZoneGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyavailabilityzonegroupModel.POST_ModifyAvailabilityZoneGroupQuery,
    headers: ActionModifyavailabilityzonegroupModel.POST_ModifyAvailabilityZoneGroupHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes the opt-in status of the Local Zone and Wavelength Zone group for your account.</p> <p>Use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeAvailabilityZones.html"> DescribeAvailabilityZones</a> to view the value for <code>GroupName</code>.</p>',
      operationId: 'POST_ModifyAvailabilityZoneGroup',
    },
  })
