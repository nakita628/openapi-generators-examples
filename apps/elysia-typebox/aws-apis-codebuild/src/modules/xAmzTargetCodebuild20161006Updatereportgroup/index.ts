import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  KeyInputSchema,
  NonEmptyStringSchema,
  ReportExportConfigSchema,
  ReportExportConfigTypeSchema,
  ReportGroupSchema,
  ReportGroupNameSchema,
  ReportGroupStatusTypeSchema,
  ReportPackagingTypeSchema,
  ReportTypeSchema,
  ResourceNotFoundExceptionSchema,
  S3ReportExportConfigSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TimestampSchema,
  UpdateReportGroupInputSchema,
  UpdateReportGroupOutputSchema,
  ValueInputSchema,
  WrapperBooleanSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006UpdatereportgroupModel } from './model'

export const xAmzTargetCodebuild20161006Updatereportgroup = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    KeyInput: KeyInputSchema,
    NonEmptyString: NonEmptyStringSchema,
    ReportExportConfig: ReportExportConfigSchema,
    ReportExportConfigType: ReportExportConfigTypeSchema,
    ReportGroup: ReportGroupSchema,
    ReportGroupName: ReportGroupNameSchema,
    ReportGroupStatusType: ReportGroupStatusTypeSchema,
    ReportPackagingType: ReportPackagingTypeSchema,
    ReportType: ReportTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3ReportExportConfig: S3ReportExportConfigSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    Timestamp: TimestampSchema,
    UpdateReportGroupInput: UpdateReportGroupInputSchema,
    UpdateReportGroupOutput: UpdateReportGroupOutputSchema,
    ValueInput: ValueInputSchema,
    WrapperBoolean: WrapperBooleanSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.UpdateReportGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006UpdatereportgroupModel.UpdateReportGroupHeaders,
    body: 'UpdateReportGroupInput',
    response: {
      200: 'UpdateReportGroupOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Updates a report group. ',
      operationId: 'UpdateReportGroup',
    },
  })
