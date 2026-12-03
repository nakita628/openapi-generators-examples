import { Elysia } from 'elysia'
import { actionAcceptreservednodeexchange } from './modules/actionAcceptreservednodeexchange'
import { actionAddpartner } from './modules/actionAddpartner'
import { actionAssociatedatashareconsumer } from './modules/actionAssociatedatashareconsumer'
import { actionAuthorizeclustersecuritygroupingress } from './modules/actionAuthorizeclustersecuritygroupingress'
import { actionAuthorizedatashare } from './modules/actionAuthorizedatashare'
import { actionAuthorizeendpointaccess } from './modules/actionAuthorizeendpointaccess'
import { actionAuthorizesnapshotaccess } from './modules/actionAuthorizesnapshotaccess'
import { actionBatchdeleteclustersnapshots } from './modules/actionBatchdeleteclustersnapshots'
import { actionBatchmodifyclustersnapshots } from './modules/actionBatchmodifyclustersnapshots'
import { actionCancelresize } from './modules/actionCancelresize'
import { actionCopyclustersnapshot } from './modules/actionCopyclustersnapshot'
import { actionCreateauthenticationprofile } from './modules/actionCreateauthenticationprofile'
import { actionCreatecluster } from './modules/actionCreatecluster'
import { actionCreateclusterparametergroup } from './modules/actionCreateclusterparametergroup'
import { actionCreateclustersecuritygroup } from './modules/actionCreateclustersecuritygroup'
import { actionCreateclustersnapshot } from './modules/actionCreateclustersnapshot'
import { actionCreateclustersubnetgroup } from './modules/actionCreateclustersubnetgroup'
import { actionCreateendpointaccess } from './modules/actionCreateendpointaccess'
import { actionCreateeventsubscription } from './modules/actionCreateeventsubscription'
import { actionCreatehsmclientcertificate } from './modules/actionCreatehsmclientcertificate'
import { actionCreatehsmconfiguration } from './modules/actionCreatehsmconfiguration'
import { actionCreatescheduledaction } from './modules/actionCreatescheduledaction'
import { actionCreatesnapshotcopygrant } from './modules/actionCreatesnapshotcopygrant'
import { actionCreatesnapshotschedule } from './modules/actionCreatesnapshotschedule'
import { actionCreatetags } from './modules/actionCreatetags'
import { actionCreateusagelimit } from './modules/actionCreateusagelimit'
import { actionDeauthorizedatashare } from './modules/actionDeauthorizedatashare'
import { actionDeleteauthenticationprofile } from './modules/actionDeleteauthenticationprofile'
import { actionDeletecluster } from './modules/actionDeletecluster'
import { actionDeleteclusterparametergroup } from './modules/actionDeleteclusterparametergroup'
import { actionDeleteclustersecuritygroup } from './modules/actionDeleteclustersecuritygroup'
import { actionDeleteclustersnapshot } from './modules/actionDeleteclustersnapshot'
import { actionDeleteclustersubnetgroup } from './modules/actionDeleteclustersubnetgroup'
import { actionDeleteendpointaccess } from './modules/actionDeleteendpointaccess'
import { actionDeleteeventsubscription } from './modules/actionDeleteeventsubscription'
import { actionDeletehsmclientcertificate } from './modules/actionDeletehsmclientcertificate'
import { actionDeletehsmconfiguration } from './modules/actionDeletehsmconfiguration'
import { actionDeletepartner } from './modules/actionDeletepartner'
import { actionDeletescheduledaction } from './modules/actionDeletescheduledaction'
import { actionDeletesnapshotcopygrant } from './modules/actionDeletesnapshotcopygrant'
import { actionDeletesnapshotschedule } from './modules/actionDeletesnapshotschedule'
import { actionDeletetags } from './modules/actionDeletetags'
import { actionDeleteusagelimit } from './modules/actionDeleteusagelimit'
import { actionDescribeaccountattributes } from './modules/actionDescribeaccountattributes'
import { actionDescribeauthenticationprofiles } from './modules/actionDescribeauthenticationprofiles'
import { actionDescribeclusterdbrevisions } from './modules/actionDescribeclusterdbrevisions'
import { actionDescribeclusterparametergroups } from './modules/actionDescribeclusterparametergroups'
import { actionDescribeclusterparameters } from './modules/actionDescribeclusterparameters'
import { actionDescribeclustersecuritygroups } from './modules/actionDescribeclustersecuritygroups'
import { actionDescribeclustersnapshots } from './modules/actionDescribeclustersnapshots'
import { actionDescribeclustersubnetgroups } from './modules/actionDescribeclustersubnetgroups'
import { actionDescribeclustertracks } from './modules/actionDescribeclustertracks'
import { actionDescribeclusterversions } from './modules/actionDescribeclusterversions'
import { actionDescribeclusters } from './modules/actionDescribeclusters'
import { actionDescribedatashares } from './modules/actionDescribedatashares'
import { actionDescribedatasharesforconsumer } from './modules/actionDescribedatasharesforconsumer'
import { actionDescribedatasharesforproducer } from './modules/actionDescribedatasharesforproducer'
import { actionDescribedefaultclusterparameters } from './modules/actionDescribedefaultclusterparameters'
import { actionDescribeendpointaccess } from './modules/actionDescribeendpointaccess'
import { actionDescribeendpointauthorization } from './modules/actionDescribeendpointauthorization'
import { actionDescribeeventcategories } from './modules/actionDescribeeventcategories'
import { actionDescribeeventsubscriptions } from './modules/actionDescribeeventsubscriptions'
import { actionDescribeevents } from './modules/actionDescribeevents'
import { actionDescribehsmclientcertificates } from './modules/actionDescribehsmclientcertificates'
import { actionDescribehsmconfigurations } from './modules/actionDescribehsmconfigurations'
import { actionDescribeloggingstatus } from './modules/actionDescribeloggingstatus'
import { actionDescribenodeconfigurationoptions } from './modules/actionDescribenodeconfigurationoptions'
import { actionDescribeorderableclusteroptions } from './modules/actionDescribeorderableclusteroptions'
import { actionDescribepartners } from './modules/actionDescribepartners'
import { actionDescribereservednodeexchangestatus } from './modules/actionDescribereservednodeexchangestatus'
import { actionDescribereservednodeofferings } from './modules/actionDescribereservednodeofferings'
import { actionDescribereservednodes } from './modules/actionDescribereservednodes'
import { actionDescriberesize } from './modules/actionDescriberesize'
import { actionDescribescheduledactions } from './modules/actionDescribescheduledactions'
import { actionDescribesnapshotcopygrants } from './modules/actionDescribesnapshotcopygrants'
import { actionDescribesnapshotschedules } from './modules/actionDescribesnapshotschedules'
import { actionDescribestorage } from './modules/actionDescribestorage'
import { actionDescribetablerestorestatus } from './modules/actionDescribetablerestorestatus'
import { actionDescribetags } from './modules/actionDescribetags'
import { actionDescribeusagelimits } from './modules/actionDescribeusagelimits'
import { actionDisablelogging } from './modules/actionDisablelogging'
import { actionDisablesnapshotcopy } from './modules/actionDisablesnapshotcopy'
import { actionDisassociatedatashareconsumer } from './modules/actionDisassociatedatashareconsumer'
import { actionEnablelogging } from './modules/actionEnablelogging'
import { actionEnablesnapshotcopy } from './modules/actionEnablesnapshotcopy'
import { actionGetclustercredentials } from './modules/actionGetclustercredentials'
import { actionGetclustercredentialswithiam } from './modules/actionGetclustercredentialswithiam'
import { actionGetreservednodeexchangeconfigurationoptions } from './modules/actionGetreservednodeexchangeconfigurationoptions'
import { actionGetreservednodeexchangeofferings } from './modules/actionGetreservednodeexchangeofferings'
import { actionModifyaquaconfiguration } from './modules/actionModifyaquaconfiguration'
import { actionModifyauthenticationprofile } from './modules/actionModifyauthenticationprofile'
import { actionModifycluster } from './modules/actionModifycluster'
import { actionModifyclusterdbrevision } from './modules/actionModifyclusterdbrevision'
import { actionModifyclusteriamroles } from './modules/actionModifyclusteriamroles'
import { actionModifyclustermaintenance } from './modules/actionModifyclustermaintenance'
import { actionModifyclusterparametergroup } from './modules/actionModifyclusterparametergroup'
import { actionModifyclustersnapshot } from './modules/actionModifyclustersnapshot'
import { actionModifyclustersnapshotschedule } from './modules/actionModifyclustersnapshotschedule'
import { actionModifyclustersubnetgroup } from './modules/actionModifyclustersubnetgroup'
import { actionModifyendpointaccess } from './modules/actionModifyendpointaccess'
import { actionModifyeventsubscription } from './modules/actionModifyeventsubscription'
import { actionModifyscheduledaction } from './modules/actionModifyscheduledaction'
import { actionModifysnapshotcopyretentionperiod } from './modules/actionModifysnapshotcopyretentionperiod'
import { actionModifysnapshotschedule } from './modules/actionModifysnapshotschedule'
import { actionModifyusagelimit } from './modules/actionModifyusagelimit'
import { actionPausecluster } from './modules/actionPausecluster'
import { actionPurchasereservednodeoffering } from './modules/actionPurchasereservednodeoffering'
import { actionRebootcluster } from './modules/actionRebootcluster'
import { actionRejectdatashare } from './modules/actionRejectdatashare'
import { actionResetclusterparametergroup } from './modules/actionResetclusterparametergroup'
import { actionResizecluster } from './modules/actionResizecluster'
import { actionRestorefromclustersnapshot } from './modules/actionRestorefromclustersnapshot'
import { actionRestoretablefromclustersnapshot } from './modules/actionRestoretablefromclustersnapshot'
import { actionResumecluster } from './modules/actionResumecluster'
import { actionRevokeclustersecuritygroupingress } from './modules/actionRevokeclustersecuritygroupingress'
import { actionRevokeendpointaccess } from './modules/actionRevokeendpointaccess'
import { actionRevokesnapshotaccess } from './modules/actionRevokesnapshotaccess'
import { actionRotateencryptionkey } from './modules/actionRotateencryptionkey'
import { actionUpdatepartnerstatus } from './modules/actionUpdatepartnerstatus'

export const app = new Elysia()
  .use(actionAcceptreservednodeexchange)
  .use(actionAddpartner)
  .use(actionAssociatedatashareconsumer)
  .use(actionAuthorizeclustersecuritygroupingress)
  .use(actionAuthorizedatashare)
  .use(actionAuthorizeendpointaccess)
  .use(actionAuthorizesnapshotaccess)
  .use(actionBatchdeleteclustersnapshots)
  .use(actionBatchmodifyclustersnapshots)
  .use(actionCancelresize)
  .use(actionCopyclustersnapshot)
  .use(actionCreateauthenticationprofile)
  .use(actionCreatecluster)
  .use(actionCreateclusterparametergroup)
  .use(actionCreateclustersecuritygroup)
  .use(actionCreateclustersnapshot)
  .use(actionCreateclustersubnetgroup)
  .use(actionCreateendpointaccess)
  .use(actionCreateeventsubscription)
  .use(actionCreatehsmclientcertificate)
  .use(actionCreatehsmconfiguration)
  .use(actionCreatescheduledaction)
  .use(actionCreatesnapshotcopygrant)
  .use(actionCreatesnapshotschedule)
  .use(actionCreatetags)
  .use(actionCreateusagelimit)
  .use(actionDeauthorizedatashare)
  .use(actionDeleteauthenticationprofile)
  .use(actionDeletecluster)
  .use(actionDeleteclusterparametergroup)
  .use(actionDeleteclustersecuritygroup)
  .use(actionDeleteclustersnapshot)
  .use(actionDeleteclustersubnetgroup)
  .use(actionDeleteendpointaccess)
  .use(actionDeleteeventsubscription)
  .use(actionDeletehsmclientcertificate)
  .use(actionDeletehsmconfiguration)
  .use(actionDeletepartner)
  .use(actionDeletescheduledaction)
  .use(actionDeletesnapshotcopygrant)
  .use(actionDeletesnapshotschedule)
  .use(actionDeletetags)
  .use(actionDeleteusagelimit)
  .use(actionDescribeaccountattributes)
  .use(actionDescribeauthenticationprofiles)
  .use(actionDescribeclusterdbrevisions)
  .use(actionDescribeclusterparametergroups)
  .use(actionDescribeclusterparameters)
  .use(actionDescribeclustersecuritygroups)
  .use(actionDescribeclustersnapshots)
  .use(actionDescribeclustersubnetgroups)
  .use(actionDescribeclustertracks)
  .use(actionDescribeclusterversions)
  .use(actionDescribeclusters)
  .use(actionDescribedatashares)
  .use(actionDescribedatasharesforconsumer)
  .use(actionDescribedatasharesforproducer)
  .use(actionDescribedefaultclusterparameters)
  .use(actionDescribeendpointaccess)
  .use(actionDescribeendpointauthorization)
  .use(actionDescribeeventcategories)
  .use(actionDescribeeventsubscriptions)
  .use(actionDescribeevents)
  .use(actionDescribehsmclientcertificates)
  .use(actionDescribehsmconfigurations)
  .use(actionDescribeloggingstatus)
  .use(actionDescribenodeconfigurationoptions)
  .use(actionDescribeorderableclusteroptions)
  .use(actionDescribepartners)
  .use(actionDescribereservednodeexchangestatus)
  .use(actionDescribereservednodeofferings)
  .use(actionDescribereservednodes)
  .use(actionDescriberesize)
  .use(actionDescribescheduledactions)
  .use(actionDescribesnapshotcopygrants)
  .use(actionDescribesnapshotschedules)
  .use(actionDescribestorage)
  .use(actionDescribetablerestorestatus)
  .use(actionDescribetags)
  .use(actionDescribeusagelimits)
  .use(actionDisablelogging)
  .use(actionDisablesnapshotcopy)
  .use(actionDisassociatedatashareconsumer)
  .use(actionEnablelogging)
  .use(actionEnablesnapshotcopy)
  .use(actionGetclustercredentials)
  .use(actionGetclustercredentialswithiam)
  .use(actionGetreservednodeexchangeconfigurationoptions)
  .use(actionGetreservednodeexchangeofferings)
  .use(actionModifyaquaconfiguration)
  .use(actionModifyauthenticationprofile)
  .use(actionModifycluster)
  .use(actionModifyclusterdbrevision)
  .use(actionModifyclusteriamroles)
  .use(actionModifyclustermaintenance)
  .use(actionModifyclusterparametergroup)
  .use(actionModifyclustersnapshot)
  .use(actionModifyclustersnapshotschedule)
  .use(actionModifyclustersubnetgroup)
  .use(actionModifyendpointaccess)
  .use(actionModifyeventsubscription)
  .use(actionModifyscheduledaction)
  .use(actionModifysnapshotcopyretentionperiod)
  .use(actionModifysnapshotschedule)
  .use(actionModifyusagelimit)
  .use(actionPausecluster)
  .use(actionPurchasereservednodeoffering)
  .use(actionRebootcluster)
  .use(actionRejectdatashare)
  .use(actionResetclusterparametergroup)
  .use(actionResizecluster)
  .use(actionRestorefromclustersnapshot)
  .use(actionRestoretablefromclustersnapshot)
  .use(actionResumecluster)
  .use(actionRevokeclustersecuritygroupingress)
  .use(actionRevokeendpointaccess)
  .use(actionRevokesnapshotaccess)
  .use(actionRotateencryptionkey)
  .use(actionUpdatepartnerstatus)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
