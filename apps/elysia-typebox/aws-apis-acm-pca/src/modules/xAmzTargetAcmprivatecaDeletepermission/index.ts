import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  ArnSchema,
  DeletePermissionRequestSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  PrincipalSchema,
  RequestFailedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaDeletepermissionModel } from './model'

export const xAmzTargetAcmprivatecaDeletepermission = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    Arn: ArnSchema,
    DeletePermissionRequest: DeletePermissionRequestSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    Principal: PrincipalSchema,
    RequestFailedException: RequestFailedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.DeletePermission', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAcmprivatecaDeletepermissionModel.DeletePermissionHeaders,
    body: 'DeletePermissionRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidArnException',
      482: 'InvalidStateException',
      483: 'RequestFailedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Revokes permissions on a private CA granted to the Certificate Manager (ACM) service principal (acm.amazonaws.com). </p> <p>These permissions allow ACM to issue and renew ACM certificates that reside in the same Amazon Web Services account as the CA. If you revoke these permissions, ACM will no longer renew the affected certificates automatically.</p> <p>Permissions can be granted with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreatePermission.html">CreatePermission</a> action and listed with the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_ListPermissions.html">ListPermissions</a> action. </p> <p class="title"> <b>About Permissions</b> </p> <ul> <li> <p>If the private CA and the certificates it issues reside in the same account, you can use <code>CreatePermission</code> to grant permissions for ACM to carry out automatic certificate renewals.</p> </li> <li> <p>For automatic certificate renewal to succeed, the ACM service principal needs permissions to create, retrieve, and list certificates.</p> </li> <li> <p>If the private CA and the ACM certificates reside in different accounts, then permissions cannot be used to enable automatic renewals. Instead, the ACM certificate owner must set up a resource-based policy to enable cross-account issuance and renewals. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/pca-rbp.html">Using a Resource Based Policy with Amazon Web Services Private CA</a>.</p> </li> </ul>',
      operationId: 'DeletePermission',
    },
  })
