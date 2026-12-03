import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DeviceNotRegisteredExceptionSchema,
  StartDeviceSyncResponseSchema,
  StartDeviceSyncRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessStartDeviceSyncHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.StartDeviceSync',
  describeRoute({
    operationId: 'StartDeviceSync',
    description:
      "<p>Resets a device and its account to the known default settings. This clears all information and settings set by previous users in the following ways:</p> <ul> <li> <p>Bluetooth - This unpairs all bluetooth devices paired with your echo device.</p> </li> <li> <p>Volume - This resets the echo device's volume to the default value.</p> </li> <li> <p>Notifications - This clears all notifications from your echo device.</p> </li> <li> <p>Lists - This clears all to-do items from your echo device.</p> </li> <li> <p>Settings - This internally syncs the room's profile (if the device is assigned to a room), contacts, address books, delegation access for account linking, and communications (if enabled on the room profile).</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartDeviceSyncResponseSchema) } },
      },
      '480': {
        description: 'DeviceNotRegisteredException',
        content: { 'application/json': { schema: resolver(DeviceNotRegisteredExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.StartDeviceSync'",
    }),
  ),
  validator('json', StartDeviceSyncRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
