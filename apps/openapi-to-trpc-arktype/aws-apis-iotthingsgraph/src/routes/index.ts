import { initTRPC } from '@trpc/server'
import { XAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingRouter } from './x-amz-target-iot-things-graph-front-end-service-associate-entity-to-thing'
import { XAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-create-flow-template'
import { XAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceRouter } from './x-amz-target-iot-things-graph-front-end-service-create-system-instance'
import { XAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-create-system-template'
import { XAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-delete-flow-template'
import { XAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceRouter } from './x-amz-target-iot-things-graph-front-end-service-delete-namespace'
import { XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceRouter } from './x-amz-target-iot-things-graph-front-end-service-delete-system-instance'
import { XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-delete-system-template'
import { XAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceRouter } from './x-amz-target-iot-things-graph-front-end-service-deploy-system-instance'
import { XAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-deprecate-flow-template'
import { XAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-deprecate-system-template'
import { XAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceRouter } from './x-amz-target-iot-things-graph-front-end-service-describe-namespace'
import { XAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingRouter } from './x-amz-target-iot-things-graph-front-end-service-dissociate-entity-from-thing'
import { XAmzTargetIotThingsGraphFrontEndServiceGetEntitiesRouter } from './x-amz-target-iot-things-graph-front-end-service-get-entities'
import { XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-get-flow-template'
import { XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsRouter } from './x-amz-target-iot-things-graph-front-end-service-get-flow-template-revisions'
import { XAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusRouter } from './x-amz-target-iot-things-graph-front-end-service-get-namespace-deletion-status'
import { XAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceRouter } from './x-amz-target-iot-things-graph-front-end-service-get-system-instance'
import { XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-get-system-template'
import { XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsRouter } from './x-amz-target-iot-things-graph-front-end-service-get-system-template-revisions'
import { XAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusRouter } from './x-amz-target-iot-things-graph-front-end-service-get-upload-status'
import { XAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesRouter } from './x-amz-target-iot-things-graph-front-end-service-list-flow-execution-messages'
import { XAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceRouter } from './x-amz-target-iot-things-graph-front-end-service-list-tags-for-resource'
import { XAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesRouter } from './x-amz-target-iot-things-graph-front-end-service-search-entities'
import { XAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsRouter } from './x-amz-target-iot-things-graph-front-end-service-search-flow-executions'
import { XAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesRouter } from './x-amz-target-iot-things-graph-front-end-service-search-flow-templates'
import { XAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesRouter } from './x-amz-target-iot-things-graph-front-end-service-search-system-instances'
import { XAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesRouter } from './x-amz-target-iot-things-graph-front-end-service-search-system-templates'
import { XAmzTargetIotThingsGraphFrontEndServiceSearchThingsRouter } from './x-amz-target-iot-things-graph-front-end-service-search-things'
import { XAmzTargetIotThingsGraphFrontEndServiceTagResourceRouter } from './x-amz-target-iot-things-graph-front-end-service-tag-resource'
import { XAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceRouter } from './x-amz-target-iot-things-graph-front-end-service-undeploy-system-instance'
import { XAmzTargetIotThingsGraphFrontEndServiceUntagResourceRouter } from './x-amz-target-iot-things-graph-front-end-service-untag-resource'
import { XAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-update-flow-template'
import { XAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateRouter } from './x-amz-target-iot-things-graph-front-end-service-update-system-template'
import { XAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsRouter } from './x-amz-target-iot-things-graph-front-end-service-upload-entity-definitions'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThing:
    XAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThingRouter,
  XAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstance:
    XAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDeleteNamespace:
    XAmzTargetIotThingsGraphFrontEndServiceDeleteNamespaceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstance:
    XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstance:
    XAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDescribeNamespace:
    XAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThing:
    XAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThingRouter,
  XAmzTargetIotThingsGraphFrontEndServiceGetEntities:
    XAmzTargetIotThingsGraphFrontEndServiceGetEntitiesRouter,
  XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisions:
    XAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisionsRouter,
  XAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatus:
    XAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusRouter,
  XAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance:
    XAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisions:
    XAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisionsRouter,
  XAmzTargetIotThingsGraphFrontEndServiceGetUploadStatus:
    XAmzTargetIotThingsGraphFrontEndServiceGetUploadStatusRouter,
  XAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessages:
    XAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesRouter,
  XAmzTargetIotThingsGraphFrontEndServiceListTagsForResource:
    XAmzTargetIotThingsGraphFrontEndServiceListTagsForResourceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceSearchEntities:
    XAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesRouter,
  XAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutions:
    XAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsRouter,
  XAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplates:
    XAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplatesRouter,
  XAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstances:
    XAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesRouter,
  XAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplates:
    XAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplatesRouter,
  XAmzTargetIotThingsGraphFrontEndServiceSearchThings:
    XAmzTargetIotThingsGraphFrontEndServiceSearchThingsRouter,
  XAmzTargetIotThingsGraphFrontEndServiceTagResource:
    XAmzTargetIotThingsGraphFrontEndServiceTagResourceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstance:
    XAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceUntagResource:
    XAmzTargetIotThingsGraphFrontEndServiceUntagResourceRouter,
  XAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplate:
    XAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplateRouter,
  XAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitions:
    XAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitionsRouter,
})
