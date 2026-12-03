import { Elysia } from 'elysia'
import { xAmzTargetCertificatemanagerAddtagstocertificate } from './modules/xAmzTargetCertificatemanagerAddtagstocertificate'
import { xAmzTargetCertificatemanagerDeletecertificate } from './modules/xAmzTargetCertificatemanagerDeletecertificate'
import { xAmzTargetCertificatemanagerDescribecertificate } from './modules/xAmzTargetCertificatemanagerDescribecertificate'
import { xAmzTargetCertificatemanagerExportcertificate } from './modules/xAmzTargetCertificatemanagerExportcertificate'
import { xAmzTargetCertificatemanagerGetaccountconfiguration } from './modules/xAmzTargetCertificatemanagerGetaccountconfiguration'
import { xAmzTargetCertificatemanagerGetcertificate } from './modules/xAmzTargetCertificatemanagerGetcertificate'
import { xAmzTargetCertificatemanagerImportcertificate } from './modules/xAmzTargetCertificatemanagerImportcertificate'
import { xAmzTargetCertificatemanagerListcertificates } from './modules/xAmzTargetCertificatemanagerListcertificates'
import { xAmzTargetCertificatemanagerListtagsforcertificate } from './modules/xAmzTargetCertificatemanagerListtagsforcertificate'
import { xAmzTargetCertificatemanagerPutaccountconfiguration } from './modules/xAmzTargetCertificatemanagerPutaccountconfiguration'
import { xAmzTargetCertificatemanagerRemovetagsfromcertificate } from './modules/xAmzTargetCertificatemanagerRemovetagsfromcertificate'
import { xAmzTargetCertificatemanagerRenewcertificate } from './modules/xAmzTargetCertificatemanagerRenewcertificate'
import { xAmzTargetCertificatemanagerRequestcertificate } from './modules/xAmzTargetCertificatemanagerRequestcertificate'
import { xAmzTargetCertificatemanagerResendvalidationemail } from './modules/xAmzTargetCertificatemanagerResendvalidationemail'
import { xAmzTargetCertificatemanagerUpdatecertificateoptions } from './modules/xAmzTargetCertificatemanagerUpdatecertificateoptions'

export const app = new Elysia()
  .use(xAmzTargetCertificatemanagerAddtagstocertificate)
  .use(xAmzTargetCertificatemanagerDeletecertificate)
  .use(xAmzTargetCertificatemanagerDescribecertificate)
  .use(xAmzTargetCertificatemanagerExportcertificate)
  .use(xAmzTargetCertificatemanagerGetaccountconfiguration)
  .use(xAmzTargetCertificatemanagerGetcertificate)
  .use(xAmzTargetCertificatemanagerImportcertificate)
  .use(xAmzTargetCertificatemanagerListcertificates)
  .use(xAmzTargetCertificatemanagerListtagsforcertificate)
  .use(xAmzTargetCertificatemanagerPutaccountconfiguration)
  .use(xAmzTargetCertificatemanagerRemovetagsfromcertificate)
  .use(xAmzTargetCertificatemanagerRenewcertificate)
  .use(xAmzTargetCertificatemanagerRequestcertificate)
  .use(xAmzTargetCertificatemanagerResendvalidationemail)
  .use(xAmzTargetCertificatemanagerUpdatecertificateoptions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
