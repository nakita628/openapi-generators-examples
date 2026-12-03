import { initTRPC } from '@trpc/server'
import { XAmzTargetCertificateManagerAddTagsToCertificateRouter } from './x-amz-target-certificate-manager-add-tags-to-certificate'
import { XAmzTargetCertificateManagerDeleteCertificateRouter } from './x-amz-target-certificate-manager-delete-certificate'
import { XAmzTargetCertificateManagerDescribeCertificateRouter } from './x-amz-target-certificate-manager-describe-certificate'
import { XAmzTargetCertificateManagerExportCertificateRouter } from './x-amz-target-certificate-manager-export-certificate'
import { XAmzTargetCertificateManagerGetAccountConfigurationRouter } from './x-amz-target-certificate-manager-get-account-configuration'
import { XAmzTargetCertificateManagerGetCertificateRouter } from './x-amz-target-certificate-manager-get-certificate'
import { XAmzTargetCertificateManagerImportCertificateRouter } from './x-amz-target-certificate-manager-import-certificate'
import { XAmzTargetCertificateManagerListCertificatesRouter } from './x-amz-target-certificate-manager-list-certificates'
import { XAmzTargetCertificateManagerListTagsForCertificateRouter } from './x-amz-target-certificate-manager-list-tags-for-certificate'
import { XAmzTargetCertificateManagerPutAccountConfigurationRouter } from './x-amz-target-certificate-manager-put-account-configuration'
import { XAmzTargetCertificateManagerRemoveTagsFromCertificateRouter } from './x-amz-target-certificate-manager-remove-tags-from-certificate'
import { XAmzTargetCertificateManagerRenewCertificateRouter } from './x-amz-target-certificate-manager-renew-certificate'
import { XAmzTargetCertificateManagerRequestCertificateRouter } from './x-amz-target-certificate-manager-request-certificate'
import { XAmzTargetCertificateManagerResendValidationEmailRouter } from './x-amz-target-certificate-manager-resend-validation-email'
import { XAmzTargetCertificateManagerUpdateCertificateOptionsRouter } from './x-amz-target-certificate-manager-update-certificate-options'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetCertificateManagerAddTagsToCertificate:
    XAmzTargetCertificateManagerAddTagsToCertificateRouter,
  XAmzTargetCertificateManagerDeleteCertificate:
    XAmzTargetCertificateManagerDeleteCertificateRouter,
  XAmzTargetCertificateManagerDescribeCertificate:
    XAmzTargetCertificateManagerDescribeCertificateRouter,
  XAmzTargetCertificateManagerExportCertificate:
    XAmzTargetCertificateManagerExportCertificateRouter,
  XAmzTargetCertificateManagerGetAccountConfiguration:
    XAmzTargetCertificateManagerGetAccountConfigurationRouter,
  XAmzTargetCertificateManagerGetCertificate: XAmzTargetCertificateManagerGetCertificateRouter,
  XAmzTargetCertificateManagerImportCertificate:
    XAmzTargetCertificateManagerImportCertificateRouter,
  XAmzTargetCertificateManagerListCertificates: XAmzTargetCertificateManagerListCertificatesRouter,
  XAmzTargetCertificateManagerListTagsForCertificate:
    XAmzTargetCertificateManagerListTagsForCertificateRouter,
  XAmzTargetCertificateManagerPutAccountConfiguration:
    XAmzTargetCertificateManagerPutAccountConfigurationRouter,
  XAmzTargetCertificateManagerRemoveTagsFromCertificate:
    XAmzTargetCertificateManagerRemoveTagsFromCertificateRouter,
  XAmzTargetCertificateManagerRenewCertificate: XAmzTargetCertificateManagerRenewCertificateRouter,
  XAmzTargetCertificateManagerRequestCertificate:
    XAmzTargetCertificateManagerRequestCertificateRouter,
  XAmzTargetCertificateManagerResendValidationEmail:
    XAmzTargetCertificateManagerResendValidationEmailRouter,
  XAmzTargetCertificateManagerUpdateCertificateOptions:
    XAmzTargetCertificateManagerUpdateCertificateOptionsRouter,
})
