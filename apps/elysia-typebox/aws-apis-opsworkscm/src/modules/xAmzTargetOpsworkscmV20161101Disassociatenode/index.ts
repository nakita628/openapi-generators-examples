import { Elysia } from 'elysia'
import {
  DisassociateNodeRequestSchema,
  DisassociateNodeResponseSchema,
  EngineAttributeSchema,
  EngineAttributeNameSchema,
  EngineAttributeValueSchema,
  EngineAttributesSchema,
  InvalidStateExceptionSchema,
  NodeAssociationStatusTokenSchema,
  NodeNameSchema,
  ResourceNotFoundExceptionSchema,
  ServerNameSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101DisassociatenodeModel } from './model'

export const xAmzTargetOpsworkscmV20161101Disassociatenode = new Elysia()
  .model({
    DisassociateNodeRequest: DisassociateNodeRequestSchema,
    DisassociateNodeResponse: DisassociateNodeResponseSchema,
    EngineAttribute: EngineAttributeSchema,
    EngineAttributeName: EngineAttributeNameSchema,
    EngineAttributeValue: EngineAttributeValueSchema,
    EngineAttributes: EngineAttributesSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    NodeAssociationStatusToken: NodeAssociationStatusTokenSchema,
    NodeName: NodeNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerName: ServerNameSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworkscmV20161101DisassociatenodeModel.DisassociateNodeHeaders,
    body: 'DisassociateNodeRequest',
    response: {
      200: 'DisassociateNodeResponse',
      480: 'InvalidStateException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "<p> Disassociates a node from an AWS OpsWorks CM server, and removes the node from the server's managed nodes. After a node is disassociated, the node key pair is no longer valid for accessing the configuration manager's API. For more information about how to associate a node, see <a>AssociateNode</a>. </p> <p>A node can can only be disassociated from a server that is in a <code>HEALTHY</code> state. Otherwise, an <code>InvalidStateException</code> is thrown. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>",
      operationId: 'DisassociateNode',
    },
  })
