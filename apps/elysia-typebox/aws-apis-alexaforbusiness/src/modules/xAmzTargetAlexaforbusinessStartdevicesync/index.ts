import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeviceNotRegisteredExceptionSchema,
  FeatureSchema,
  FeaturesSchema,
  StartDeviceSyncRequestSchema,
  StartDeviceSyncResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessStartdevicesyncModel } from './model'

export const xAmzTargetAlexaforbusinessStartdevicesync = new Elysia()
  .model({
    Arn: ArnSchema,
    DeviceNotRegisteredException: DeviceNotRegisteredExceptionSchema,
    Feature: FeatureSchema,
    Features: FeaturesSchema,
    StartDeviceSyncRequest: StartDeviceSyncRequestSchema,
    StartDeviceSyncResponse: StartDeviceSyncResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.StartDeviceSync', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessStartdevicesyncModel.StartDeviceSyncHeaders,
    body: 'StartDeviceSyncRequest',
    response: { 200: 'StartDeviceSyncResponse', 480: 'DeviceNotRegisteredException' },
    detail: {
      tags: [],
      description:
        "<p>Resets a device and its account to the known default settings. This clears all information and settings set by previous users in the following ways:</p> <ul> <li> <p>Bluetooth - This unpairs all bluetooth devices paired with your echo device.</p> </li> <li> <p>Volume - This resets the echo device's volume to the default value.</p> </li> <li> <p>Notifications - This clears all notifications from your echo device.</p> </li> <li> <p>Lists - This clears all to-do items from your echo device.</p> </li> <li> <p>Settings - This internally syncs the room's profile (if the device is assigned to a room), contacts, address books, delegation access for account linking, and communications (if enabled on the room profile).</p> </li> </ul>",
      operationId: 'StartDeviceSync',
    },
  })
