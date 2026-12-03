import { Hono } from 'hono'
import {
  xAmzTargetAwsLicenseManagerAcceptGrantHandler,
  xAmzTargetAwsLicenseManagerCheckInLicenseHandler,
  xAmzTargetAwsLicenseManagerCheckoutBorrowLicenseHandler,
  xAmzTargetAwsLicenseManagerCheckoutLicenseHandler,
  xAmzTargetAwsLicenseManagerCreateGrantHandler,
  xAmzTargetAwsLicenseManagerCreateGrantVersionHandler,
  xAmzTargetAwsLicenseManagerCreateLicenseHandler,
  xAmzTargetAwsLicenseManagerCreateLicenseConfigurationHandler,
  xAmzTargetAwsLicenseManagerCreateLicenseConversionTaskForResourceHandler,
  xAmzTargetAwsLicenseManagerCreateLicenseManagerReportGeneratorHandler,
  xAmzTargetAwsLicenseManagerCreateLicenseVersionHandler,
  xAmzTargetAwsLicenseManagerCreateTokenHandler,
  xAmzTargetAwsLicenseManagerDeleteGrantHandler,
  xAmzTargetAwsLicenseManagerDeleteLicenseHandler,
  xAmzTargetAwsLicenseManagerDeleteLicenseConfigurationHandler,
  xAmzTargetAwsLicenseManagerDeleteLicenseManagerReportGeneratorHandler,
  xAmzTargetAwsLicenseManagerDeleteTokenHandler,
  xAmzTargetAwsLicenseManagerExtendLicenseConsumptionHandler,
  xAmzTargetAwsLicenseManagerGetAccessTokenHandler,
  xAmzTargetAwsLicenseManagerGetGrantHandler,
  xAmzTargetAwsLicenseManagerGetLicenseHandler,
  xAmzTargetAwsLicenseManagerGetLicenseConfigurationHandler,
  xAmzTargetAwsLicenseManagerGetLicenseConversionTaskHandler,
  xAmzTargetAwsLicenseManagerGetLicenseManagerReportGeneratorHandler,
  xAmzTargetAwsLicenseManagerGetLicenseUsageHandler,
  xAmzTargetAwsLicenseManagerGetServiceSettingsHandler,
  xAmzTargetAwsLicenseManagerListAssociationsForLicenseConfigurationHandler,
  xAmzTargetAwsLicenseManagerListDistributedGrantsHandler,
  xAmzTargetAwsLicenseManagerListFailuresForLicenseConfigurationOperationsHandler,
  xAmzTargetAwsLicenseManagerListLicenseConfigurationsHandler,
  xAmzTargetAwsLicenseManagerListLicenseConversionTasksHandler,
  xAmzTargetAwsLicenseManagerListLicenseManagerReportGeneratorsHandler,
  xAmzTargetAwsLicenseManagerListLicenseSpecificationsForResourceHandler,
  xAmzTargetAwsLicenseManagerListLicenseVersionsHandler,
  xAmzTargetAwsLicenseManagerListLicensesHandler,
  xAmzTargetAwsLicenseManagerListReceivedGrantsHandler,
  xAmzTargetAwsLicenseManagerListReceivedGrantsForOrganizationHandler,
  xAmzTargetAwsLicenseManagerListReceivedLicensesHandler,
  xAmzTargetAwsLicenseManagerListReceivedLicensesForOrganizationHandler,
  xAmzTargetAwsLicenseManagerListResourceInventoryHandler,
  xAmzTargetAwsLicenseManagerListTagsForResourceHandler,
  xAmzTargetAwsLicenseManagerListTokensHandler,
  xAmzTargetAwsLicenseManagerListUsageForLicenseConfigurationHandler,
  xAmzTargetAwsLicenseManagerRejectGrantHandler,
  xAmzTargetAwsLicenseManagerTagResourceHandler,
  xAmzTargetAwsLicenseManagerUntagResourceHandler,
  xAmzTargetAwsLicenseManagerUpdateLicenseConfigurationHandler,
  xAmzTargetAwsLicenseManagerUpdateLicenseManagerReportGeneratorHandler,
  xAmzTargetAwsLicenseManagerUpdateLicenseSpecificationsForResourceHandler,
  xAmzTargetAwsLicenseManagerUpdateServiceSettingsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAwsLicenseManagerAcceptGrantHandler)
  .route('/', xAmzTargetAwsLicenseManagerCheckInLicenseHandler)
  .route('/', xAmzTargetAwsLicenseManagerCheckoutBorrowLicenseHandler)
  .route('/', xAmzTargetAwsLicenseManagerCheckoutLicenseHandler)
  .route('/', xAmzTargetAwsLicenseManagerCreateGrantHandler)
  .route('/', xAmzTargetAwsLicenseManagerCreateGrantVersionHandler)
  .route('/', xAmzTargetAwsLicenseManagerCreateLicenseHandler)
  .route('/', xAmzTargetAwsLicenseManagerCreateLicenseConfigurationHandler)
  .route('/', xAmzTargetAwsLicenseManagerCreateLicenseConversionTaskForResourceHandler)
  .route('/', xAmzTargetAwsLicenseManagerCreateLicenseManagerReportGeneratorHandler)
  .route('/', xAmzTargetAwsLicenseManagerCreateLicenseVersionHandler)
  .route('/', xAmzTargetAwsLicenseManagerCreateTokenHandler)
  .route('/', xAmzTargetAwsLicenseManagerDeleteGrantHandler)
  .route('/', xAmzTargetAwsLicenseManagerDeleteLicenseHandler)
  .route('/', xAmzTargetAwsLicenseManagerDeleteLicenseConfigurationHandler)
  .route('/', xAmzTargetAwsLicenseManagerDeleteLicenseManagerReportGeneratorHandler)
  .route('/', xAmzTargetAwsLicenseManagerDeleteTokenHandler)
  .route('/', xAmzTargetAwsLicenseManagerExtendLicenseConsumptionHandler)
  .route('/', xAmzTargetAwsLicenseManagerGetAccessTokenHandler)
  .route('/', xAmzTargetAwsLicenseManagerGetGrantHandler)
  .route('/', xAmzTargetAwsLicenseManagerGetLicenseHandler)
  .route('/', xAmzTargetAwsLicenseManagerGetLicenseConfigurationHandler)
  .route('/', xAmzTargetAwsLicenseManagerGetLicenseConversionTaskHandler)
  .route('/', xAmzTargetAwsLicenseManagerGetLicenseManagerReportGeneratorHandler)
  .route('/', xAmzTargetAwsLicenseManagerGetLicenseUsageHandler)
  .route('/', xAmzTargetAwsLicenseManagerGetServiceSettingsHandler)
  .route('/', xAmzTargetAwsLicenseManagerListAssociationsForLicenseConfigurationHandler)
  .route('/', xAmzTargetAwsLicenseManagerListDistributedGrantsHandler)
  .route('/', xAmzTargetAwsLicenseManagerListFailuresForLicenseConfigurationOperationsHandler)
  .route('/', xAmzTargetAwsLicenseManagerListLicenseConfigurationsHandler)
  .route('/', xAmzTargetAwsLicenseManagerListLicenseConversionTasksHandler)
  .route('/', xAmzTargetAwsLicenseManagerListLicenseManagerReportGeneratorsHandler)
  .route('/', xAmzTargetAwsLicenseManagerListLicenseSpecificationsForResourceHandler)
  .route('/', xAmzTargetAwsLicenseManagerListLicenseVersionsHandler)
  .route('/', xAmzTargetAwsLicenseManagerListLicensesHandler)
  .route('/', xAmzTargetAwsLicenseManagerListReceivedGrantsHandler)
  .route('/', xAmzTargetAwsLicenseManagerListReceivedGrantsForOrganizationHandler)
  .route('/', xAmzTargetAwsLicenseManagerListReceivedLicensesHandler)
  .route('/', xAmzTargetAwsLicenseManagerListReceivedLicensesForOrganizationHandler)
  .route('/', xAmzTargetAwsLicenseManagerListResourceInventoryHandler)
  .route('/', xAmzTargetAwsLicenseManagerListTagsForResourceHandler)
  .route('/', xAmzTargetAwsLicenseManagerListTokensHandler)
  .route('/', xAmzTargetAwsLicenseManagerListUsageForLicenseConfigurationHandler)
  .route('/', xAmzTargetAwsLicenseManagerRejectGrantHandler)
  .route('/', xAmzTargetAwsLicenseManagerTagResourceHandler)
  .route('/', xAmzTargetAwsLicenseManagerUntagResourceHandler)
  .route('/', xAmzTargetAwsLicenseManagerUpdateLicenseConfigurationHandler)
  .route('/', xAmzTargetAwsLicenseManagerUpdateLicenseManagerReportGeneratorHandler)
  .route('/', xAmzTargetAwsLicenseManagerUpdateLicenseSpecificationsForResourceHandler)
  .route('/', xAmzTargetAwsLicenseManagerUpdateServiceSettingsHandler)

export default app
