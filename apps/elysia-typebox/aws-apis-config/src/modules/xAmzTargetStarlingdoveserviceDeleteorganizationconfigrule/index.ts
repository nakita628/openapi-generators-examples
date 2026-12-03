import { Elysia, t } from 'elysia'
import {
  DeleteOrganizationConfigRuleRequestSchema,
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationConfigRuleNameSchema,
  ResourceInUseExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteorganizationconfigruleModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteorganizationconfigrule = new Elysia()
  .model({
    DeleteOrganizationConfigRuleRequest: DeleteOrganizationConfigRuleRequestSchema,
    NoSuchOrganizationConfigRuleException: NoSuchOrganizationConfigRuleExceptionSchema,
    OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
    OrganizationConfigRuleName: OrganizationConfigRuleNameSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeleteorganizationconfigruleModel.DeleteOrganizationConfigRuleHeaders,
      body: 'DeleteOrganizationConfigRuleRequest',
      response: {
        200: t.Void(),
        480: 'NoSuchOrganizationConfigRuleException',
        481: 'ResourceInUseException',
        482: 'OrganizationAccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the specified organization Config rule and all of its evaluation results from all member accounts in that organization. </p> <p>Only a management account and a delegated administrator account can delete an organization Config rule. When calling this API with a delegated administrator, you must ensure Organizations <code>ListDelegatedAdministrator</code> permissions are added.</p> <p>Config sets the state of a rule to DELETE_IN_PROGRESS until the deletion is complete. You cannot update a rule while it is in this state.</p>',
        operationId: 'DeleteOrganizationConfigRule',
      },
    },
  )
