import { initTRPC } from '@trpc/server'
import { XAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionRouter } from './x-amz-target-kinesis-analytics20180523-add-application-cloud-watch-logging-option'
import { XAmzTargetKinesisAnalytics20180523AddApplicationInputRouter } from './x-amz-target-kinesis-analytics20180523-add-application-input'
import { XAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationRouter } from './x-amz-target-kinesis-analytics20180523-add-application-input-processing-configuration'
import { XAmzTargetKinesisAnalytics20180523AddApplicationOutputRouter } from './x-amz-target-kinesis-analytics20180523-add-application-output'
import { XAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceRouter } from './x-amz-target-kinesis-analytics20180523-add-application-reference-data-source'
import { XAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationRouter } from './x-amz-target-kinesis-analytics20180523-add-application-vpc-configuration'
import { XAmzTargetKinesisAnalytics20180523CreateApplicationRouter } from './x-amz-target-kinesis-analytics20180523-create-application'
import { XAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlRouter } from './x-amz-target-kinesis-analytics20180523-create-application-presigned-url'
import { XAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotRouter } from './x-amz-target-kinesis-analytics20180523-create-application-snapshot'
import { XAmzTargetKinesisAnalytics20180523DeleteApplicationRouter } from './x-amz-target-kinesis-analytics20180523-delete-application'
import { XAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionRouter } from './x-amz-target-kinesis-analytics20180523-delete-application-cloud-watch-logging-option'
import { XAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationRouter } from './x-amz-target-kinesis-analytics20180523-delete-application-input-processing-configuration'
import { XAmzTargetKinesisAnalytics20180523DeleteApplicationOutputRouter } from './x-amz-target-kinesis-analytics20180523-delete-application-output'
import { XAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceRouter } from './x-amz-target-kinesis-analytics20180523-delete-application-reference-data-source'
import { XAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotRouter } from './x-amz-target-kinesis-analytics20180523-delete-application-snapshot'
import { XAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationRouter } from './x-amz-target-kinesis-analytics20180523-delete-application-vpc-configuration'
import { XAmzTargetKinesisAnalytics20180523DescribeApplicationRouter } from './x-amz-target-kinesis-analytics20180523-describe-application'
import { XAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotRouter } from './x-amz-target-kinesis-analytics20180523-describe-application-snapshot'
import { XAmzTargetKinesisAnalytics20180523DescribeApplicationVersionRouter } from './x-amz-target-kinesis-analytics20180523-describe-application-version'
import { XAmzTargetKinesisAnalytics20180523DiscoverInputSchemaRouter } from './x-amz-target-kinesis-analytics20180523-discover-input-schema'
import { XAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsRouter } from './x-amz-target-kinesis-analytics20180523-list-application-snapshots'
import { XAmzTargetKinesisAnalytics20180523ListApplicationVersionsRouter } from './x-amz-target-kinesis-analytics20180523-list-application-versions'
import { XAmzTargetKinesisAnalytics20180523ListApplicationsRouter } from './x-amz-target-kinesis-analytics20180523-list-applications'
import { XAmzTargetKinesisAnalytics20180523ListTagsForResourceRouter } from './x-amz-target-kinesis-analytics20180523-list-tags-for-resource'
import { XAmzTargetKinesisAnalytics20180523RollbackApplicationRouter } from './x-amz-target-kinesis-analytics20180523-rollback-application'
import { XAmzTargetKinesisAnalytics20180523StartApplicationRouter } from './x-amz-target-kinesis-analytics20180523-start-application'
import { XAmzTargetKinesisAnalytics20180523StopApplicationRouter } from './x-amz-target-kinesis-analytics20180523-stop-application'
import { XAmzTargetKinesisAnalytics20180523TagResourceRouter } from './x-amz-target-kinesis-analytics20180523-tag-resource'
import { XAmzTargetKinesisAnalytics20180523UntagResourceRouter } from './x-amz-target-kinesis-analytics20180523-untag-resource'
import { XAmzTargetKinesisAnalytics20180523UpdateApplicationRouter } from './x-amz-target-kinesis-analytics20180523-update-application'
import { XAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationRouter } from './x-amz-target-kinesis-analytics20180523-update-application-maintenance-configuration'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOption:
    XAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionRouter,
  XAmzTargetKinesisAnalytics20180523AddApplicationInput:
    XAmzTargetKinesisAnalytics20180523AddApplicationInputRouter,
  XAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfiguration:
    XAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationRouter,
  XAmzTargetKinesisAnalytics20180523AddApplicationOutput:
    XAmzTargetKinesisAnalytics20180523AddApplicationOutputRouter,
  XAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSource:
    XAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceRouter,
  XAmzTargetKinesisAnalytics20180523AddApplicationVpcConfiguration:
    XAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationRouter,
  XAmzTargetKinesisAnalytics20180523CreateApplication:
    XAmzTargetKinesisAnalytics20180523CreateApplicationRouter,
  XAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrl:
    XAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlRouter,
  XAmzTargetKinesisAnalytics20180523CreateApplicationSnapshot:
    XAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotRouter,
  XAmzTargetKinesisAnalytics20180523DeleteApplication:
    XAmzTargetKinesisAnalytics20180523DeleteApplicationRouter,
  XAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOption:
    XAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionRouter,
  XAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfiguration:
    XAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationRouter,
  XAmzTargetKinesisAnalytics20180523DeleteApplicationOutput:
    XAmzTargetKinesisAnalytics20180523DeleteApplicationOutputRouter,
  XAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSource:
    XAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceRouter,
  XAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshot:
    XAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotRouter,
  XAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfiguration:
    XAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationRouter,
  XAmzTargetKinesisAnalytics20180523DescribeApplication:
    XAmzTargetKinesisAnalytics20180523DescribeApplicationRouter,
  XAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshot:
    XAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotRouter,
  XAmzTargetKinesisAnalytics20180523DescribeApplicationVersion:
    XAmzTargetKinesisAnalytics20180523DescribeApplicationVersionRouter,
  XAmzTargetKinesisAnalytics20180523DiscoverInputSchema:
    XAmzTargetKinesisAnalytics20180523DiscoverInputSchemaRouter,
  XAmzTargetKinesisAnalytics20180523ListApplicationSnapshots:
    XAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsRouter,
  XAmzTargetKinesisAnalytics20180523ListApplicationVersions:
    XAmzTargetKinesisAnalytics20180523ListApplicationVersionsRouter,
  XAmzTargetKinesisAnalytics20180523ListApplications:
    XAmzTargetKinesisAnalytics20180523ListApplicationsRouter,
  XAmzTargetKinesisAnalytics20180523ListTagsForResource:
    XAmzTargetKinesisAnalytics20180523ListTagsForResourceRouter,
  XAmzTargetKinesisAnalytics20180523RollbackApplication:
    XAmzTargetKinesisAnalytics20180523RollbackApplicationRouter,
  XAmzTargetKinesisAnalytics20180523StartApplication:
    XAmzTargetKinesisAnalytics20180523StartApplicationRouter,
  XAmzTargetKinesisAnalytics20180523StopApplication:
    XAmzTargetKinesisAnalytics20180523StopApplicationRouter,
  XAmzTargetKinesisAnalytics20180523TagResource:
    XAmzTargetKinesisAnalytics20180523TagResourceRouter,
  XAmzTargetKinesisAnalytics20180523UntagResource:
    XAmzTargetKinesisAnalytics20180523UntagResourceRouter,
  XAmzTargetKinesisAnalytics20180523UpdateApplication:
    XAmzTargetKinesisAnalytics20180523UpdateApplicationRouter,
  XAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfiguration:
    XAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationRouter,
})
