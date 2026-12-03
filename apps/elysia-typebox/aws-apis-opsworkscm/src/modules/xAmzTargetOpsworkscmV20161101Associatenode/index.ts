import { Elysia } from 'elysia'
import {
  AssociateNodeRequestSchema,
  AssociateNodeResponseSchema,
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
import { XAmzTargetOpsworkscmV20161101AssociatenodeModel } from './model'

export const xAmzTargetOpsworkscmV20161101Associatenode = new Elysia()
  .model({
    AssociateNodeRequest: AssociateNodeRequestSchema,
    AssociateNodeResponse: AssociateNodeResponseSchema,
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
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworkscmV20161101AssociatenodeModel.AssociateNodeHeaders,
    body: 'AssociateNodeRequest',
    response: {
      200: 'AssociateNodeResponse',
      480: 'InvalidStateException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p> Associates a new node with the server. For more information about how to disassociate a node, see <a>DisassociateNode</a>.</p> <p> On a Chef server: This command is an alternative to <code>knife bootstrap</code>.</p> <p> Example (Chef): <code>aws opsworks-cm associate-node --server-name <i>MyServer</i> --node-name <i>MyManagedNode</i> --engine-attributes "Name=<i>CHEF_ORGANIZATION</i>,Value=default" "Name=<i>CHEF_NODE_PUBLIC_KEY</i>,Value=<i>public-key-pem</i>"</code> </p> <p> On a Puppet server, this command is an alternative to the <code>puppet cert sign</code> command that signs a Puppet node CSR. </p> <p> Example (Puppet): <code>aws opsworks-cm associate-node --server-name <i>MyServer</i> --node-name <i>MyManagedNode</i> --engine-attributes "Name=<i>PUPPET_NODE_CSR</i>,Value=<i>csr-pem</i>"</code> </p> <p> A node can can only be associated with servers that are in a <code>HEALTHY</code> state. Otherwise, an <code>InvalidStateException</code> is thrown. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. The AssociateNode API call can be integrated into Auto Scaling configurations, AWS Cloudformation templates, or the user data of a server\'s instance. </p>',
      operationId: 'AssociateNode',
    },
  })
