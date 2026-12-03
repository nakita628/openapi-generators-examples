import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CodeGenArgNameSchema,
  CodeGenArgValueSchema,
  CodeGenEdgeSchema,
  CodeGenIdentifierSchema,
  CodeGenNodeSchema,
  CodeGenNodeArgSchema,
  CodeGenNodeArgsSchema,
  CodeGenNodeTypeSchema,
  DagEdgesSchema,
  DagNodesSchema,
  GetDataflowGraphRequestSchema,
  GetDataflowGraphResponseSchema,
  IntegerSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  PythonScriptSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetdataflowgraphModel } from './model'

export const xAmzTargetAwsglueGetdataflowgraph = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CodeGenArgName: CodeGenArgNameSchema,
    CodeGenArgValue: CodeGenArgValueSchema,
    CodeGenEdge: CodeGenEdgeSchema,
    CodeGenIdentifier: CodeGenIdentifierSchema,
    CodeGenNode: CodeGenNodeSchema,
    CodeGenNodeArg: CodeGenNodeArgSchema,
    CodeGenNodeArgs: CodeGenNodeArgsSchema,
    CodeGenNodeType: CodeGenNodeTypeSchema,
    DagEdges: DagEdgesSchema,
    DagNodes: DagNodesSchema,
    GetDataflowGraphRequest: GetDataflowGraphRequestSchema,
    GetDataflowGraphResponse: GetDataflowGraphResponseSchema,
    Integer: IntegerSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PythonScript: PythonScriptSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetDataflowGraph', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetdataflowgraphModel.GetDataflowGraphHeaders,
    body: 'GetDataflowGraphRequest',
    response: {
      200: 'GetDataflowGraphResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Transforms a Python script into a directed acyclic graph (DAG). ',
      operationId: 'GetDataflowGraph',
    },
  })
