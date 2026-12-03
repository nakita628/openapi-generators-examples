import { Elysia, t } from 'elysia'
import { ActionDeactivatemfadeviceModel } from './model'

export const actionDeactivatemfadevice = new Elysia()
  .get('/#Action=DeactivateMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeactivatemfadeviceModel.GET_DeactivateMFADeviceQuery,
    headers: ActionDeactivatemfadeviceModel.GET_DeactivateMFADeviceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Enabling a virtual multi-factor authentication (MFA) device</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_DeactivateMFADevice',
    },
  })
  .post('/#Action=DeactivateMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeactivatemfadeviceModel.POST_DeactivateMFADeviceQuery,
    headers: ActionDeactivatemfadeviceModel.POST_DeactivateMFADeviceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Deactivates the specified MFA device and removes it from association with the user name for which it was originally enabled.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Enabling a virtual multi-factor authentication (MFA) device</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_DeactivateMFADevice',
    },
  })
