import { Elysia } from 'elysia'
import { xAmzTargetAcmprivatecaCreatecertificateauthority } from './modules/xAmzTargetAcmprivatecaCreatecertificateauthority'
import { xAmzTargetAcmprivatecaCreatecertificateauthorityauditreport } from './modules/xAmzTargetAcmprivatecaCreatecertificateauthorityauditreport'
import { xAmzTargetAcmprivatecaCreatepermission } from './modules/xAmzTargetAcmprivatecaCreatepermission'
import { xAmzTargetAcmprivatecaDeletecertificateauthority } from './modules/xAmzTargetAcmprivatecaDeletecertificateauthority'
import { xAmzTargetAcmprivatecaDeletepermission } from './modules/xAmzTargetAcmprivatecaDeletepermission'
import { xAmzTargetAcmprivatecaDeletepolicy } from './modules/xAmzTargetAcmprivatecaDeletepolicy'
import { xAmzTargetAcmprivatecaDescribecertificateauthority } from './modules/xAmzTargetAcmprivatecaDescribecertificateauthority'
import { xAmzTargetAcmprivatecaDescribecertificateauthorityauditreport } from './modules/xAmzTargetAcmprivatecaDescribecertificateauthorityauditreport'
import { xAmzTargetAcmprivatecaGetcertificate } from './modules/xAmzTargetAcmprivatecaGetcertificate'
import { xAmzTargetAcmprivatecaGetcertificateauthoritycertificate } from './modules/xAmzTargetAcmprivatecaGetcertificateauthoritycertificate'
import { xAmzTargetAcmprivatecaGetcertificateauthoritycsr } from './modules/xAmzTargetAcmprivatecaGetcertificateauthoritycsr'
import { xAmzTargetAcmprivatecaGetpolicy } from './modules/xAmzTargetAcmprivatecaGetpolicy'
import { xAmzTargetAcmprivatecaImportcertificateauthoritycertificate } from './modules/xAmzTargetAcmprivatecaImportcertificateauthoritycertificate'
import { xAmzTargetAcmprivatecaIssuecertificate } from './modules/xAmzTargetAcmprivatecaIssuecertificate'
import { xAmzTargetAcmprivatecaListcertificateauthorities } from './modules/xAmzTargetAcmprivatecaListcertificateauthorities'
import { xAmzTargetAcmprivatecaListpermissions } from './modules/xAmzTargetAcmprivatecaListpermissions'
import { xAmzTargetAcmprivatecaListtags } from './modules/xAmzTargetAcmprivatecaListtags'
import { xAmzTargetAcmprivatecaPutpolicy } from './modules/xAmzTargetAcmprivatecaPutpolicy'
import { xAmzTargetAcmprivatecaRestorecertificateauthority } from './modules/xAmzTargetAcmprivatecaRestorecertificateauthority'
import { xAmzTargetAcmprivatecaRevokecertificate } from './modules/xAmzTargetAcmprivatecaRevokecertificate'
import { xAmzTargetAcmprivatecaTagcertificateauthority } from './modules/xAmzTargetAcmprivatecaTagcertificateauthority'
import { xAmzTargetAcmprivatecaUntagcertificateauthority } from './modules/xAmzTargetAcmprivatecaUntagcertificateauthority'
import { xAmzTargetAcmprivatecaUpdatecertificateauthority } from './modules/xAmzTargetAcmprivatecaUpdatecertificateauthority'

export const app = new Elysia()
  .use(xAmzTargetAcmprivatecaCreatecertificateauthority)
  .use(xAmzTargetAcmprivatecaCreatecertificateauthorityauditreport)
  .use(xAmzTargetAcmprivatecaCreatepermission)
  .use(xAmzTargetAcmprivatecaDeletecertificateauthority)
  .use(xAmzTargetAcmprivatecaDeletepermission)
  .use(xAmzTargetAcmprivatecaDeletepolicy)
  .use(xAmzTargetAcmprivatecaDescribecertificateauthority)
  .use(xAmzTargetAcmprivatecaDescribecertificateauthorityauditreport)
  .use(xAmzTargetAcmprivatecaGetcertificate)
  .use(xAmzTargetAcmprivatecaGetcertificateauthoritycertificate)
  .use(xAmzTargetAcmprivatecaGetcertificateauthoritycsr)
  .use(xAmzTargetAcmprivatecaGetpolicy)
  .use(xAmzTargetAcmprivatecaImportcertificateauthoritycertificate)
  .use(xAmzTargetAcmprivatecaIssuecertificate)
  .use(xAmzTargetAcmprivatecaListcertificateauthorities)
  .use(xAmzTargetAcmprivatecaListpermissions)
  .use(xAmzTargetAcmprivatecaListtags)
  .use(xAmzTargetAcmprivatecaPutpolicy)
  .use(xAmzTargetAcmprivatecaRestorecertificateauthority)
  .use(xAmzTargetAcmprivatecaRevokecertificate)
  .use(xAmzTargetAcmprivatecaTagcertificateauthority)
  .use(xAmzTargetAcmprivatecaUntagcertificateauthority)
  .use(xAmzTargetAcmprivatecaUpdatecertificateauthority)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
