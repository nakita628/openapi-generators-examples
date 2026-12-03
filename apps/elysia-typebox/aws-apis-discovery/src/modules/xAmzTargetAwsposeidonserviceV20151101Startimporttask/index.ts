import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  ClientRequestTokenSchema,
  HomeRegionNotSetExceptionSchema,
  ImportStatusSchema,
  ImportTaskSchema,
  ImportTaskIdentifierSchema,
  ImportTaskNameSchema,
  ImportURLSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceInUseExceptionSchema,
  S3PresignedUrlSchema,
  ServerInternalErrorExceptionSchema,
  StartImportTaskRequestSchema,
  StartImportTaskResponseSchema,
  TimeStampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101StartimporttaskModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Startimporttask = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    ImportStatus: ImportStatusSchema,
    ImportTask: ImportTaskSchema,
    ImportTaskIdentifier: ImportTaskIdentifierSchema,
    ImportTaskName: ImportTaskNameSchema,
    ImportURL: ImportURLSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    S3PresignedUrl: S3PresignedUrlSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    StartImportTaskRequest: StartImportTaskRequestSchema,
    StartImportTaskResponse: StartImportTaskResponseSchema,
    TimeStamp: TimeStampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartImportTask',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwsposeidonserviceV20151101StartimporttaskModel.StartImportTaskHeaders,
      body: 'StartImportTaskRequest',
      response: {
        200: 'StartImportTaskResponse',
        480: 'ResourceInUseException',
        481: 'AuthorizationErrorException',
        482: 'InvalidParameterException',
        483: 'InvalidParameterValueException',
        484: 'ServerInternalErrorException',
        485: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          '<p>Starts an import task, which allows you to import details of your on-premises environment directly into Amazon Web Services Migration Hub without having to use the Application Discovery Service (ADS) tools such as the Discovery Connector or Discovery Agent. This gives you the option to perform migration assessment and planning directly from your imported data, including the ability to group your devices as applications and track their migration status.</p> <p>To start an import request, do this:</p> <ol> <li> <p>Download the specially formatted comma separated value (CSV) import template, which you can find here: <a href="https://s3.us-west-2.amazonaws.com/templates-7cffcf56-bd96-4b1c-b45b-a5b42f282e46/import_template.csv">https://s3.us-west-2.amazonaws.com/templates-7cffcf56-bd96-4b1c-b45b-a5b42f282e46/import_template.csv</a>.</p> </li> <li> <p>Fill out the template with your server and application data.</p> </li> <li> <p>Upload your import file to an Amazon S3 bucket, and make a note of it\'s Object URL. Your import file must be in the CSV format.</p> </li> <li> <p>Use the console or the <code>StartImportTask</code> command with the Amazon Web Services CLI or one of the Amazon Web Services SDKs to import the records from your file.</p> </li> </ol> <p>For more information, including step-by-step procedures, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-import.html">Migration Hub Import</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p> <note> <p>There are limits to the number of import tasks you can create (and delete) in an Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/ads_service_limits.html">Amazon Web Services Application Discovery Service Limits</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p> </note>',
        operationId: 'StartImportTask',
      },
    },
  )
