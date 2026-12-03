import { initTRPC } from '@trpc/server'
import { XAmzTargetACMPrivateCACreateCertificateAuthorityRouter } from './x-amz-target-acm-private-ca-create-certificate-authority'
import { XAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportRouter } from './x-amz-target-acm-private-ca-create-certificate-authority-audit-report'
import { XAmzTargetACMPrivateCACreatePermissionRouter } from './x-amz-target-acm-private-ca-create-permission'
import { XAmzTargetACMPrivateCADeleteCertificateAuthorityRouter } from './x-amz-target-acm-private-ca-delete-certificate-authority'
import { XAmzTargetACMPrivateCADeletePermissionRouter } from './x-amz-target-acm-private-ca-delete-permission'
import { XAmzTargetACMPrivateCADeletePolicyRouter } from './x-amz-target-acm-private-ca-delete-policy'
import { XAmzTargetACMPrivateCADescribeCertificateAuthorityRouter } from './x-amz-target-acm-private-ca-describe-certificate-authority'
import { XAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportRouter } from './x-amz-target-acm-private-ca-describe-certificate-authority-audit-report'
import { XAmzTargetACMPrivateCAGetCertificateRouter } from './x-amz-target-acm-private-ca-get-certificate'
import { XAmzTargetACMPrivateCAGetCertificateAuthorityCertificateRouter } from './x-amz-target-acm-private-ca-get-certificate-authority-certificate'
import { XAmzTargetACMPrivateCAGetCertificateAuthorityCsrRouter } from './x-amz-target-acm-private-ca-get-certificate-authority-csr'
import { XAmzTargetACMPrivateCAGetPolicyRouter } from './x-amz-target-acm-private-ca-get-policy'
import { XAmzTargetACMPrivateCAImportCertificateAuthorityCertificateRouter } from './x-amz-target-acm-private-ca-import-certificate-authority-certificate'
import { XAmzTargetACMPrivateCAIssueCertificateRouter } from './x-amz-target-acm-private-ca-issue-certificate'
import { XAmzTargetACMPrivateCAListCertificateAuthoritiesRouter } from './x-amz-target-acm-private-ca-list-certificate-authorities'
import { XAmzTargetACMPrivateCAListPermissionsRouter } from './x-amz-target-acm-private-ca-list-permissions'
import { XAmzTargetACMPrivateCAListTagsRouter } from './x-amz-target-acm-private-ca-list-tags'
import { XAmzTargetACMPrivateCAPutPolicyRouter } from './x-amz-target-acm-private-ca-put-policy'
import { XAmzTargetACMPrivateCARestoreCertificateAuthorityRouter } from './x-amz-target-acm-private-ca-restore-certificate-authority'
import { XAmzTargetACMPrivateCARevokeCertificateRouter } from './x-amz-target-acm-private-ca-revoke-certificate'
import { XAmzTargetACMPrivateCATagCertificateAuthorityRouter } from './x-amz-target-acm-private-ca-tag-certificate-authority'
import { XAmzTargetACMPrivateCAUntagCertificateAuthorityRouter } from './x-amz-target-acm-private-ca-untag-certificate-authority'
import { XAmzTargetACMPrivateCAUpdateCertificateAuthorityRouter } from './x-amz-target-acm-private-ca-update-certificate-authority'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetACMPrivateCACreateCertificateAuthority:
    XAmzTargetACMPrivateCACreateCertificateAuthorityRouter,
  XAmzTargetACMPrivateCACreateCertificateAuthorityAuditReport:
    XAmzTargetACMPrivateCACreateCertificateAuthorityAuditReportRouter,
  XAmzTargetACMPrivateCACreatePermission: XAmzTargetACMPrivateCACreatePermissionRouter,
  XAmzTargetACMPrivateCADeleteCertificateAuthority:
    XAmzTargetACMPrivateCADeleteCertificateAuthorityRouter,
  XAmzTargetACMPrivateCADeletePermission: XAmzTargetACMPrivateCADeletePermissionRouter,
  XAmzTargetACMPrivateCADeletePolicy: XAmzTargetACMPrivateCADeletePolicyRouter,
  XAmzTargetACMPrivateCADescribeCertificateAuthority:
    XAmzTargetACMPrivateCADescribeCertificateAuthorityRouter,
  XAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReport:
    XAmzTargetACMPrivateCADescribeCertificateAuthorityAuditReportRouter,
  XAmzTargetACMPrivateCAGetCertificate: XAmzTargetACMPrivateCAGetCertificateRouter,
  XAmzTargetACMPrivateCAGetCertificateAuthorityCertificate:
    XAmzTargetACMPrivateCAGetCertificateAuthorityCertificateRouter,
  XAmzTargetACMPrivateCAGetCertificateAuthorityCsr:
    XAmzTargetACMPrivateCAGetCertificateAuthorityCsrRouter,
  XAmzTargetACMPrivateCAGetPolicy: XAmzTargetACMPrivateCAGetPolicyRouter,
  XAmzTargetACMPrivateCAImportCertificateAuthorityCertificate:
    XAmzTargetACMPrivateCAImportCertificateAuthorityCertificateRouter,
  XAmzTargetACMPrivateCAIssueCertificate: XAmzTargetACMPrivateCAIssueCertificateRouter,
  XAmzTargetACMPrivateCAListCertificateAuthorities:
    XAmzTargetACMPrivateCAListCertificateAuthoritiesRouter,
  XAmzTargetACMPrivateCAListPermissions: XAmzTargetACMPrivateCAListPermissionsRouter,
  XAmzTargetACMPrivateCAListTags: XAmzTargetACMPrivateCAListTagsRouter,
  XAmzTargetACMPrivateCAPutPolicy: XAmzTargetACMPrivateCAPutPolicyRouter,
  XAmzTargetACMPrivateCARestoreCertificateAuthority:
    XAmzTargetACMPrivateCARestoreCertificateAuthorityRouter,
  XAmzTargetACMPrivateCARevokeCertificate: XAmzTargetACMPrivateCARevokeCertificateRouter,
  XAmzTargetACMPrivateCATagCertificateAuthority:
    XAmzTargetACMPrivateCATagCertificateAuthorityRouter,
  XAmzTargetACMPrivateCAUntagCertificateAuthority:
    XAmzTargetACMPrivateCAUntagCertificateAuthorityRouter,
  XAmzTargetACMPrivateCAUpdateCertificateAuthority:
    XAmzTargetACMPrivateCAUpdateCertificateAuthorityRouter,
})
