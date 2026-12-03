import { Elysia, t } from 'elysia'
import {
  ActivitySchema,
  AddressSchema,
  AlgorithmSchema,
  BadRequestSchema,
  ConfigurationSchema,
  CostMatrixSchema,
  DetailSchema,
  DriveTimeBreakSchema,
  ErrorMessageSchema,
  GroupRelationSchema,
  InternalErrorMessageSchema,
  JobIdSchema,
  JobRelationSchema,
  ObjectiveSchema,
  RequestSchema,
  ResponseSchema,
  ResponseAddressSchema,
  RouteSchema,
  RoutePointSchema,
  RoutingSchema,
  ServiceSchema,
  ShipmentSchema,
  SnappedWaypointSchema,
  SolutionSchema,
  StopSchema,
  TimeWindowSchema,
  TimeWindowBreakSchema,
  VehicleSchema,
  VehicleProfileIdSchema,
  VehicleTypeSchema,
} from '../../components/schemas'
import { VrpModel } from './model'

export const vrp = new Elysia()
  .model({
    Activity: ActivitySchema,
    Address: AddressSchema,
    Algorithm: AlgorithmSchema,
    BadRequest: BadRequestSchema,
    Configuration: ConfigurationSchema,
    CostMatrix: CostMatrixSchema,
    Detail: DetailSchema,
    DriveTimeBreak: DriveTimeBreakSchema,
    ErrorMessage: ErrorMessageSchema,
    GroupRelation: GroupRelationSchema,
    InternalErrorMessage: InternalErrorMessageSchema,
    JobId: JobIdSchema,
    JobRelation: JobRelationSchema,
    Objective: ObjectiveSchema,
    Request: RequestSchema,
    Response: ResponseSchema,
    ResponseAddress: ResponseAddressSchema,
    Route: RouteSchema,
    RoutePoint: RoutePointSchema,
    Routing: RoutingSchema,
    Service: ServiceSchema,
    Shipment: ShipmentSchema,
    SnappedWaypoint: SnappedWaypointSchema,
    Solution: SolutionSchema,
    Stop: StopSchema,
    TimeWindow: TimeWindowSchema,
    TimeWindowBreak: TimeWindowBreakSchema,
    Vehicle: VehicleSchema,
    VehicleProfileId: VehicleProfileIdSchema,
    VehicleType: VehicleTypeSchema,
  })
  .post('/vrp', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Request',
    response: { 200: 'Response', 400: 'BadRequest', 500: 'InternalErrorMessage' },
    detail: {
      tags: ['Route Optimization API'],
      summary: 'POST route optimization problem',
      description:
        '\nTo get started with the Route Optimization API, please read the [introduction](#tag/Route-Optimization-API).\n\nTo solve a new vehicle routing problem, make a HTTP POST to this URL\n\n```\nhttps://graphhopper.com/api/1/vrp?key=<your_key>\n```\n\nIt returns the solution to this problem in the JSON response.\n\nPlease note that this URL is very well suited to solve minor problems.\nLarger vehicle routing problems, which take longer than 10 seconds to solve, cannot be solved.\nTo solve them, please use the [batch mode URL](#operation/asyncVRP) instead.\n',
      operationId: 'solveVRP',
    },
  })
  .post('/vrp/optimize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Request',
    response: { 200: 'JobId', 400: 'BadRequest', 500: 'InternalErrorMessage' },
    detail: {
      tags: ['Route Optimization API'],
      summary: 'POST route optimization problem (batch mode)',
      description:
        "\nTo solve a vehicle routing problem, perform the following steps:\n\n1.) Make a HTTP POST to this URL\n\n```\nhttps://graphhopper.com/api/1/vrp/optimize?key=<your_key>\n```\n\nIt returns a job id (job_id).\n\n2.) Take the job id and fetch the solution for the vehicle routing problem from this URL:\n\n```\nhttps://graphhopper.com/api/1/vrp/solution/<job_id>?key=<your_key>\n```\n\nWe recommend to query the solution every 500ms until it returns 'status=finished'.\n\n**Note**: Since the workflow is a bit more cumbersome and since you lose some time in fetching the solution, you should always prefer\nthe [synchronous endpoint](#operation/solveVRP). You should use the batch mode only for long running problems.\n",
      operationId: 'asyncVRP',
    },
  })
  .get('/vrp/solution/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VrpModel.getSolutionParams,
    response: {
      200: 'Response',
      400: 'BadRequest',
      404: VrpModel.getSolutionResponse404,
      500: t.Void(),
    },
    detail: {
      tags: ['Route Optimization API'],
      summary: 'GET the solution (batch mode)',
      description:
        '\nTake the job id and fetch the solution for the vehicle routing problem from this URL:\n\n```\nhttps://graphhopper.com/api/1/vrp/solution/<job_id>?key=<your_key>\n```\n\nYou get the job id by sending a vehicle routing problem to the [batch mode URL](#operation/asyncVRP).\n',
      operationId: 'getSolution',
    },
  })
