import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  AlreadyExistsExceptionSchema,
  ComplianceResourceIdListSchema,
  ConflictExceptionSchema,
  ControlInputParameterSchema,
  ControlInputParametersSchema,
  ControlNameSchema,
  ControlScopeSchema,
  CreateFrameworkOutputSchema,
  CreateReportPlanOutputSchema,
  DescribeFrameworkOutputSchema,
  DescribeReportJobOutputSchema,
  DescribeReportPlanOutputSchema,
  FormatListSchema,
  FrameworkSchema,
  FrameworkControlSchema,
  FrameworkControlsSchema,
  FrameworkDescriptionSchema,
  FrameworkListSchema,
  FrameworkNameSchema,
  InvalidParameterValueExceptionSchema,
  LimitExceededExceptionSchema,
  ListFrameworksOutputSchema,
  ListReportJobsOutputSchema,
  ListReportPlansOutputSchema,
  MissingParameterValueExceptionSchema,
  ParameterNameSchema,
  ParameterValueSchema,
  ReportDeliveryChannelSchema,
  ReportDestinationSchema,
  ReportJobSchema,
  ReportJobIdSchema,
  ReportJobListSchema,
  ReportPlanSchema,
  ReportPlanDescriptionSchema,
  ReportPlanListSchema,
  ReportPlanNameSchema,
  ReportSettingSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeListSchema,
  ServiceUnavailableExceptionSchema,
  StartReportJobOutputSchema,
  UpdateFrameworkOutputSchema,
  UpdateReportPlanOutputSchema,
  IntegerSchema,
  StringSchema,
  StringListSchema,
  StringMapSchema,
  TimestampSchema,
} from '../../components/schemas'
import { AuditModel } from './model'

export const audit = new Elysia()
  .model({
    ARN: ARNSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    ComplianceResourceIdList: ComplianceResourceIdListSchema,
    ConflictException: ConflictExceptionSchema,
    ControlInputParameter: ControlInputParameterSchema,
    ControlInputParameters: ControlInputParametersSchema,
    ControlName: ControlNameSchema,
    ControlScope: ControlScopeSchema,
    CreateFrameworkOutput: CreateFrameworkOutputSchema,
    CreateReportPlanOutput: CreateReportPlanOutputSchema,
    DescribeFrameworkOutput: DescribeFrameworkOutputSchema,
    DescribeReportJobOutput: DescribeReportJobOutputSchema,
    DescribeReportPlanOutput: DescribeReportPlanOutputSchema,
    FormatList: FormatListSchema,
    Framework: FrameworkSchema,
    FrameworkControl: FrameworkControlSchema,
    FrameworkControls: FrameworkControlsSchema,
    FrameworkDescription: FrameworkDescriptionSchema,
    FrameworkList: FrameworkListSchema,
    FrameworkName: FrameworkNameSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListFrameworksOutput: ListFrameworksOutputSchema,
    ListReportJobsOutput: ListReportJobsOutputSchema,
    ListReportPlansOutput: ListReportPlansOutputSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ParameterName: ParameterNameSchema,
    ParameterValue: ParameterValueSchema,
    ReportDeliveryChannel: ReportDeliveryChannelSchema,
    ReportDestination: ReportDestinationSchema,
    ReportJob: ReportJobSchema,
    ReportJobId: ReportJobIdSchema,
    ReportJobList: ReportJobListSchema,
    ReportPlan: ReportPlanSchema,
    ReportPlanDescription: ReportPlanDescriptionSchema,
    ReportPlanList: ReportPlanListSchema,
    ReportPlanName: ReportPlanNameSchema,
    ReportSetting: ReportSettingSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceTypeList: ResourceTypeListSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StartReportJobOutput: StartReportJobOutputSchema,
    UpdateFrameworkOutput: UpdateFrameworkOutputSchema,
    UpdateReportPlanOutput: UpdateReportPlanOutputSchema,
    Integer: IntegerSchema,
    String: StringSchema,
    StringList: StringListSchema,
    StringMap: StringMapSchema,
    Timestamp: TimestampSchema,
  })
  .get('/audit/frameworks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AuditModel.ListFrameworksQuery,
    headers: AuditModel.ListFrameworksHeaders,
    response: {
      200: 'ListFrameworksOutput',
      480: 'InvalidParameterValueException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of all frameworks for an Amazon Web Services account and Amazon Web Services Region.',
      operationId: 'ListFrameworks',
    },
  })
  .post('/audit/frameworks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuditModel.CreateFrameworkHeaders,
    body: AuditModel.CreateFrameworkBody,
    response: {
      200: 'CreateFrameworkOutput',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
      482: 'InvalidParameterValueException',
      483: 'MissingParameterValueException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Creates a framework with one or more controls. A framework is a collection of controls that you can use to evaluate your backup practices. By using pre-built customizable controls to define your policies, you can evaluate whether your backup practices comply with your policies and which resources are not yet in compliance.',
      operationId: 'CreateFramework',
    },
  })
  .get('/audit/report-plans', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AuditModel.ListReportPlansQuery,
    headers: AuditModel.ListReportPlansHeaders,
    response: {
      200: 'ListReportPlansOutput',
      480: 'InvalidParameterValueException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of your report plans. For detailed information about a single report plan, use <code>DescribeReportPlan</code>.',
      operationId: 'ListReportPlans',
    },
  })
  .post('/audit/report-plans', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AuditModel.CreateReportPlanHeaders,
    body: AuditModel.CreateReportPlanBody,
    response: {
      200: 'CreateReportPlanOutput',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
      482: 'InvalidParameterValueException',
      483: 'ServiceUnavailableException',
      484: 'MissingParameterValueException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a report plan. A report plan is a document that contains information about the contents of the report and where Backup will deliver it.</p> <p>If you call <code>CreateReportPlan</code> with a plan that already exists, you receive an <code>AlreadyExistsException</code> exception.</p>',
      operationId: 'CreateReportPlan',
    },
  })
  .get('/audit/frameworks/:frameworkName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuditModel.DescribeFrameworkParams,
    headers: AuditModel.DescribeFrameworkHeaders,
    response: {
      200: 'DescribeFrameworkOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Returns the framework details for the specified <code>FrameworkName</code>.',
      operationId: 'DescribeFramework',
    },
  })
  .put('/audit/frameworks/:frameworkName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuditModel.UpdateFrameworkParams,
    headers: AuditModel.UpdateFrameworkHeaders,
    body: AuditModel.UpdateFrameworkBody,
    response: {
      200: 'UpdateFrameworkOutput',
      480: 'AlreadyExistsException',
      481: 'ResourceNotFoundException',
      482: 'LimitExceededException',
      483: 'InvalidParameterValueException',
      484: 'MissingParameterValueException',
      485: 'ConflictException',
      486: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing framework identified by its <code>FrameworkName</code> with the input document in JSON format.',
      operationId: 'UpdateFramework',
    },
  })
  .delete('/audit/frameworks/:frameworkName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuditModel.DeleteFrameworkParams,
    headers: AuditModel.DeleteFrameworkHeaders,
    response: {
      200: t.Void(),
      480: 'MissingParameterValueException',
      481: 'InvalidParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Deletes the framework specified by a framework name.',
      operationId: 'DeleteFramework',
    },
  })
  .get('/audit/report-plans/:reportPlanName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuditModel.DescribeReportPlanParams,
    headers: AuditModel.DescribeReportPlanHeaders,
    response: {
      200: 'DescribeReportPlanOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of all report plans for an Amazon Web Services account and Amazon Web Services Region.',
      operationId: 'DescribeReportPlan',
    },
  })
  .put('/audit/report-plans/:reportPlanName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuditModel.UpdateReportPlanParams,
    headers: AuditModel.UpdateReportPlanHeaders,
    body: AuditModel.UpdateReportPlanBody,
    response: {
      200: 'UpdateReportPlanOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'ServiceUnavailableException',
      483: 'MissingParameterValueException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Updates an existing report plan identified by its <code>ReportPlanName</code> with the input document in JSON format.',
      operationId: 'UpdateReportPlan',
    },
  })
  .delete('/audit/report-plans/:reportPlanName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuditModel.DeleteReportPlanParams,
    headers: AuditModel.DeleteReportPlanHeaders,
    response: {
      200: t.Void(),
      480: 'MissingParameterValueException',
      481: 'InvalidParameterValueException',
      482: 'ConflictException',
      483: 'ServiceUnavailableException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Deletes the report plan specified by a report plan name.',
      operationId: 'DeleteReportPlan',
    },
  })
  .get('/audit/report-jobs/:reportPlanName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AuditModel.DescribeReportJobParams,
    headers: AuditModel.DescribeReportJobHeaders,
    response: {
      200: 'DescribeReportJobOutput',
      480: 'ServiceUnavailableException',
      481: 'MissingParameterValueException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns the details associated with creating a report as specified by its <code>ReportJobId</code>.',
      operationId: 'DescribeReportJob',
    },
  })
  .get('/audit/report-jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AuditModel.ListReportJobsQuery,
    headers: AuditModel.ListReportJobsHeaders,
    response: {
      200: 'ListReportJobsOutput',
      480: 'InvalidParameterValueException',
      481: 'ServiceUnavailableException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns details about your report jobs.',
      operationId: 'ListReportJobs',
    },
  })
  .post('/audit/report-jobs/:reportPlanName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuditModel.StartReportJobParams,
    headers: AuditModel.StartReportJobHeaders,
    body: AuditModel.StartReportJobBody,
    response: {
      200: 'StartReportJobOutput',
      480: 'InvalidParameterValueException',
      481: 'ServiceUnavailableException',
      482: 'MissingParameterValueException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Starts an on-demand report job for the specified report plan.',
      operationId: 'StartReportJob',
    },
  })
