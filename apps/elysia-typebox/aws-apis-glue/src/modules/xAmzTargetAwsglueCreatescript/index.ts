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
  CreateScriptRequestSchema,
  CreateScriptResponseSchema,
  DagEdgesSchema,
  DagNodesSchema,
  IntegerSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LanguageSchema,
  OperationTimeoutExceptionSchema,
  PythonScriptSchema,
  ScalaCodeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreatescriptModel } from './model'

export const xAmzTargetAwsglueCreatescript = new Elysia()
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
    CreateScriptRequest: CreateScriptRequestSchema,
    CreateScriptResponse: CreateScriptResponseSchema,
    DagEdges: DagEdgesSchema,
    DagNodes: DagNodesSchema,
    Integer: IntegerSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Language: LanguageSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PythonScript: PythonScriptSchema,
    ScalaCode: ScalaCodeSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateScript', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreatescriptModel.CreateScriptHeaders,
    body: 'CreateScriptRequest',
    response: {
      200: 'CreateScriptResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Transforms a directed acyclic graph (DAG) into code.',
      operationId: 'CreateScript',
    },
  })
