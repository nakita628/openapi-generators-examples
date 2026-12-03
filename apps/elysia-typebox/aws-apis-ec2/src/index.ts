import { Elysia } from 'elysia'
import { actionAcceptaddresstransfer } from './modules/actionAcceptaddresstransfer'
import { actionAcceptreservedinstancesexchangequote } from './modules/actionAcceptreservedinstancesexchangequote'
import { actionAccepttransitgatewaymulticastdomainassociations } from './modules/actionAccepttransitgatewaymulticastdomainassociations'
import { actionAccepttransitgatewaypeeringattachment } from './modules/actionAccepttransitgatewaypeeringattachment'
import { actionAccepttransitgatewayvpcattachment } from './modules/actionAccepttransitgatewayvpcattachment'
import { actionAcceptvpcendpointconnections } from './modules/actionAcceptvpcendpointconnections'
import { actionAcceptvpcpeeringconnection } from './modules/actionAcceptvpcpeeringconnection'
import { actionAdvertisebyoipcidr } from './modules/actionAdvertisebyoipcidr'
import { actionAllocateaddress } from './modules/actionAllocateaddress'
import { actionAllocatehosts } from './modules/actionAllocatehosts'
import { actionAllocateipampoolcidr } from './modules/actionAllocateipampoolcidr'
import { actionApplysecuritygroupstoclientvpntargetnetwork } from './modules/actionApplysecuritygroupstoclientvpntargetnetwork'
import { actionAssignipv6addresses } from './modules/actionAssignipv6addresses'
import { actionAssignprivateipaddresses } from './modules/actionAssignprivateipaddresses'
import { actionAssignprivatenatgatewayaddress } from './modules/actionAssignprivatenatgatewayaddress'
import { actionAssociateaddress } from './modules/actionAssociateaddress'
import { actionAssociateclientvpntargetnetwork } from './modules/actionAssociateclientvpntargetnetwork'
import { actionAssociatedhcpoptions } from './modules/actionAssociatedhcpoptions'
import { actionAssociateenclavecertificateiamrole } from './modules/actionAssociateenclavecertificateiamrole'
import { actionAssociateiaminstanceprofile } from './modules/actionAssociateiaminstanceprofile'
import { actionAssociateinstanceeventwindow } from './modules/actionAssociateinstanceeventwindow'
import { actionAssociateipamresourcediscovery } from './modules/actionAssociateipamresourcediscovery'
import { actionAssociatenatgatewayaddress } from './modules/actionAssociatenatgatewayaddress'
import { actionAssociateroutetable } from './modules/actionAssociateroutetable'
import { actionAssociatesubnetcidrblock } from './modules/actionAssociatesubnetcidrblock'
import { actionAssociatetransitgatewaymulticastdomain } from './modules/actionAssociatetransitgatewaymulticastdomain'
import { actionAssociatetransitgatewaypolicytable } from './modules/actionAssociatetransitgatewaypolicytable'
import { actionAssociatetransitgatewayroutetable } from './modules/actionAssociatetransitgatewayroutetable'
import { actionAssociatetrunkinterface } from './modules/actionAssociatetrunkinterface'
import { actionAssociatevpccidrblock } from './modules/actionAssociatevpccidrblock'
import { actionAttachclassiclinkvpc } from './modules/actionAttachclassiclinkvpc'
import { actionAttachinternetgateway } from './modules/actionAttachinternetgateway'
import { actionAttachnetworkinterface } from './modules/actionAttachnetworkinterface'
import { actionAttachverifiedaccesstrustprovider } from './modules/actionAttachverifiedaccesstrustprovider'
import { actionAttachvolume } from './modules/actionAttachvolume'
import { actionAttachvpngateway } from './modules/actionAttachvpngateway'
import { actionAuthorizeclientvpningress } from './modules/actionAuthorizeclientvpningress'
import { actionAuthorizesecuritygroupegress } from './modules/actionAuthorizesecuritygroupegress'
import { actionAuthorizesecuritygroupingress } from './modules/actionAuthorizesecuritygroupingress'
import { actionBundleinstance } from './modules/actionBundleinstance'
import { actionCancelbundletask } from './modules/actionCancelbundletask'
import { actionCancelcapacityreservation } from './modules/actionCancelcapacityreservation'
import { actionCancelcapacityreservationfleets } from './modules/actionCancelcapacityreservationfleets'
import { actionCancelconversiontask } from './modules/actionCancelconversiontask'
import { actionCancelexporttask } from './modules/actionCancelexporttask'
import { actionCancelimagelaunchpermission } from './modules/actionCancelimagelaunchpermission'
import { actionCancelimporttask } from './modules/actionCancelimporttask'
import { actionCancelreservedinstanceslisting } from './modules/actionCancelreservedinstanceslisting'
import { actionCancelspotfleetrequests } from './modules/actionCancelspotfleetrequests'
import { actionCancelspotinstancerequests } from './modules/actionCancelspotinstancerequests'
import { actionConfirmproductinstance } from './modules/actionConfirmproductinstance'
import { actionCopyfpgaimage } from './modules/actionCopyfpgaimage'
import { actionCopyimage } from './modules/actionCopyimage'
import { actionCopysnapshot } from './modules/actionCopysnapshot'
import { actionCreatecapacityreservation } from './modules/actionCreatecapacityreservation'
import { actionCreatecapacityreservationfleet } from './modules/actionCreatecapacityreservationfleet'
import { actionCreatecarriergateway } from './modules/actionCreatecarriergateway'
import { actionCreateclientvpnendpoint } from './modules/actionCreateclientvpnendpoint'
import { actionCreateclientvpnroute } from './modules/actionCreateclientvpnroute'
import { actionCreatecoipcidr } from './modules/actionCreatecoipcidr'
import { actionCreatecoippool } from './modules/actionCreatecoippool'
import { actionCreatecustomergateway } from './modules/actionCreatecustomergateway'
import { actionCreatedefaultsubnet } from './modules/actionCreatedefaultsubnet'
import { actionCreatedefaultvpc } from './modules/actionCreatedefaultvpc'
import { actionCreatedhcpoptions } from './modules/actionCreatedhcpoptions'
import { actionCreateegressonlyinternetgateway } from './modules/actionCreateegressonlyinternetgateway'
import { actionCreatefleet } from './modules/actionCreatefleet'
import { actionCreateflowlogs } from './modules/actionCreateflowlogs'
import { actionCreatefpgaimage } from './modules/actionCreatefpgaimage'
import { actionCreateimage } from './modules/actionCreateimage'
import { actionCreateinstanceeventwindow } from './modules/actionCreateinstanceeventwindow'
import { actionCreateinstanceexporttask } from './modules/actionCreateinstanceexporttask'
import { actionCreateinternetgateway } from './modules/actionCreateinternetgateway'
import { actionCreateipam } from './modules/actionCreateipam'
import { actionCreateipampool } from './modules/actionCreateipampool'
import { actionCreateipamresourcediscovery } from './modules/actionCreateipamresourcediscovery'
import { actionCreateipamscope } from './modules/actionCreateipamscope'
import { actionCreatekeypair } from './modules/actionCreatekeypair'
import { actionCreatelaunchtemplate } from './modules/actionCreatelaunchtemplate'
import { actionCreatelaunchtemplateversion } from './modules/actionCreatelaunchtemplateversion'
import { actionCreatelocalgatewayroute } from './modules/actionCreatelocalgatewayroute'
import { actionCreatelocalgatewayroutetable } from './modules/actionCreatelocalgatewayroutetable'
import { actionCreatelocalgatewayroutetablevirtualinterfacegroupassociation } from './modules/actionCreatelocalgatewayroutetablevirtualinterfacegroupassociation'
import { actionCreatelocalgatewayroutetablevpcassociation } from './modules/actionCreatelocalgatewayroutetablevpcassociation'
import { actionCreatemanagedprefixlist } from './modules/actionCreatemanagedprefixlist'
import { actionCreatenatgateway } from './modules/actionCreatenatgateway'
import { actionCreatenetworkacl } from './modules/actionCreatenetworkacl'
import { actionCreatenetworkaclentry } from './modules/actionCreatenetworkaclentry'
import { actionCreatenetworkinsightsaccessscope } from './modules/actionCreatenetworkinsightsaccessscope'
import { actionCreatenetworkinsightspath } from './modules/actionCreatenetworkinsightspath'
import { actionCreatenetworkinterface } from './modules/actionCreatenetworkinterface'
import { actionCreatenetworkinterfacepermission } from './modules/actionCreatenetworkinterfacepermission'
import { actionCreateplacementgroup } from './modules/actionCreateplacementgroup'
import { actionCreatepublicipv4pool } from './modules/actionCreatepublicipv4pool'
import { actionCreatereplacerootvolumetask } from './modules/actionCreatereplacerootvolumetask'
import { actionCreatereservedinstanceslisting } from './modules/actionCreatereservedinstanceslisting'
import { actionCreaterestoreimagetask } from './modules/actionCreaterestoreimagetask'
import { actionCreateroute } from './modules/actionCreateroute'
import { actionCreateroutetable } from './modules/actionCreateroutetable'
import { actionCreatesecuritygroup } from './modules/actionCreatesecuritygroup'
import { actionCreatesnapshot } from './modules/actionCreatesnapshot'
import { actionCreatesnapshots } from './modules/actionCreatesnapshots'
import { actionCreatespotdatafeedsubscription } from './modules/actionCreatespotdatafeedsubscription'
import { actionCreatestoreimagetask } from './modules/actionCreatestoreimagetask'
import { actionCreatesubnet } from './modules/actionCreatesubnet'
import { actionCreatesubnetcidrreservation } from './modules/actionCreatesubnetcidrreservation'
import { actionCreatetags } from './modules/actionCreatetags'
import { actionCreatetrafficmirrorfilter } from './modules/actionCreatetrafficmirrorfilter'
import { actionCreatetrafficmirrorfilterrule } from './modules/actionCreatetrafficmirrorfilterrule'
import { actionCreatetrafficmirrorsession } from './modules/actionCreatetrafficmirrorsession'
import { actionCreatetrafficmirrortarget } from './modules/actionCreatetrafficmirrortarget'
import { actionCreatetransitgateway } from './modules/actionCreatetransitgateway'
import { actionCreatetransitgatewayconnect } from './modules/actionCreatetransitgatewayconnect'
import { actionCreatetransitgatewayconnectpeer } from './modules/actionCreatetransitgatewayconnectpeer'
import { actionCreatetransitgatewaymulticastdomain } from './modules/actionCreatetransitgatewaymulticastdomain'
import { actionCreatetransitgatewaypeeringattachment } from './modules/actionCreatetransitgatewaypeeringattachment'
import { actionCreatetransitgatewaypolicytable } from './modules/actionCreatetransitgatewaypolicytable'
import { actionCreatetransitgatewayprefixlistreference } from './modules/actionCreatetransitgatewayprefixlistreference'
import { actionCreatetransitgatewayroute } from './modules/actionCreatetransitgatewayroute'
import { actionCreatetransitgatewayroutetable } from './modules/actionCreatetransitgatewayroutetable'
import { actionCreatetransitgatewayroutetableannouncement } from './modules/actionCreatetransitgatewayroutetableannouncement'
import { actionCreatetransitgatewayvpcattachment } from './modules/actionCreatetransitgatewayvpcattachment'
import { actionCreateverifiedaccessendpoint } from './modules/actionCreateverifiedaccessendpoint'
import { actionCreateverifiedaccessgroup } from './modules/actionCreateverifiedaccessgroup'
import { actionCreateverifiedaccessinstance } from './modules/actionCreateverifiedaccessinstance'
import { actionCreateverifiedaccesstrustprovider } from './modules/actionCreateverifiedaccesstrustprovider'
import { actionCreatevolume } from './modules/actionCreatevolume'
import { actionCreatevpc } from './modules/actionCreatevpc'
import { actionCreatevpcendpoint } from './modules/actionCreatevpcendpoint'
import { actionCreatevpcendpointconnectionnotification } from './modules/actionCreatevpcendpointconnectionnotification'
import { actionCreatevpcendpointserviceconfiguration } from './modules/actionCreatevpcendpointserviceconfiguration'
import { actionCreatevpcpeeringconnection } from './modules/actionCreatevpcpeeringconnection'
import { actionCreatevpnconnection } from './modules/actionCreatevpnconnection'
import { actionCreatevpnconnectionroute } from './modules/actionCreatevpnconnectionroute'
import { actionCreatevpngateway } from './modules/actionCreatevpngateway'
import { actionDeletecarriergateway } from './modules/actionDeletecarriergateway'
import { actionDeleteclientvpnendpoint } from './modules/actionDeleteclientvpnendpoint'
import { actionDeleteclientvpnroute } from './modules/actionDeleteclientvpnroute'
import { actionDeletecoipcidr } from './modules/actionDeletecoipcidr'
import { actionDeletecoippool } from './modules/actionDeletecoippool'
import { actionDeletecustomergateway } from './modules/actionDeletecustomergateway'
import { actionDeletedhcpoptions } from './modules/actionDeletedhcpoptions'
import { actionDeleteegressonlyinternetgateway } from './modules/actionDeleteegressonlyinternetgateway'
import { actionDeletefleets } from './modules/actionDeletefleets'
import { actionDeleteflowlogs } from './modules/actionDeleteflowlogs'
import { actionDeletefpgaimage } from './modules/actionDeletefpgaimage'
import { actionDeleteinstanceeventwindow } from './modules/actionDeleteinstanceeventwindow'
import { actionDeleteinternetgateway } from './modules/actionDeleteinternetgateway'
import { actionDeleteipam } from './modules/actionDeleteipam'
import { actionDeleteipampool } from './modules/actionDeleteipampool'
import { actionDeleteipamresourcediscovery } from './modules/actionDeleteipamresourcediscovery'
import { actionDeleteipamscope } from './modules/actionDeleteipamscope'
import { actionDeletekeypair } from './modules/actionDeletekeypair'
import { actionDeletelaunchtemplate } from './modules/actionDeletelaunchtemplate'
import { actionDeletelaunchtemplateversions } from './modules/actionDeletelaunchtemplateversions'
import { actionDeletelocalgatewayroute } from './modules/actionDeletelocalgatewayroute'
import { actionDeletelocalgatewayroutetable } from './modules/actionDeletelocalgatewayroutetable'
import { actionDeletelocalgatewayroutetablevirtualinterfacegroupassociation } from './modules/actionDeletelocalgatewayroutetablevirtualinterfacegroupassociation'
import { actionDeletelocalgatewayroutetablevpcassociation } from './modules/actionDeletelocalgatewayroutetablevpcassociation'
import { actionDeletemanagedprefixlist } from './modules/actionDeletemanagedprefixlist'
import { actionDeletenatgateway } from './modules/actionDeletenatgateway'
import { actionDeletenetworkacl } from './modules/actionDeletenetworkacl'
import { actionDeletenetworkaclentry } from './modules/actionDeletenetworkaclentry'
import { actionDeletenetworkinsightsaccessscope } from './modules/actionDeletenetworkinsightsaccessscope'
import { actionDeletenetworkinsightsaccessscopeanalysis } from './modules/actionDeletenetworkinsightsaccessscopeanalysis'
import { actionDeletenetworkinsightsanalysis } from './modules/actionDeletenetworkinsightsanalysis'
import { actionDeletenetworkinsightspath } from './modules/actionDeletenetworkinsightspath'
import { actionDeletenetworkinterface } from './modules/actionDeletenetworkinterface'
import { actionDeletenetworkinterfacepermission } from './modules/actionDeletenetworkinterfacepermission'
import { actionDeleteplacementgroup } from './modules/actionDeleteplacementgroup'
import { actionDeletepublicipv4pool } from './modules/actionDeletepublicipv4pool'
import { actionDeletequeuedreservedinstances } from './modules/actionDeletequeuedreservedinstances'
import { actionDeleteroute } from './modules/actionDeleteroute'
import { actionDeleteroutetable } from './modules/actionDeleteroutetable'
import { actionDeletesecuritygroup } from './modules/actionDeletesecuritygroup'
import { actionDeletesnapshot } from './modules/actionDeletesnapshot'
import { actionDeletespotdatafeedsubscription } from './modules/actionDeletespotdatafeedsubscription'
import { actionDeletesubnet } from './modules/actionDeletesubnet'
import { actionDeletesubnetcidrreservation } from './modules/actionDeletesubnetcidrreservation'
import { actionDeletetags } from './modules/actionDeletetags'
import { actionDeletetrafficmirrorfilter } from './modules/actionDeletetrafficmirrorfilter'
import { actionDeletetrafficmirrorfilterrule } from './modules/actionDeletetrafficmirrorfilterrule'
import { actionDeletetrafficmirrorsession } from './modules/actionDeletetrafficmirrorsession'
import { actionDeletetrafficmirrortarget } from './modules/actionDeletetrafficmirrortarget'
import { actionDeletetransitgateway } from './modules/actionDeletetransitgateway'
import { actionDeletetransitgatewayconnect } from './modules/actionDeletetransitgatewayconnect'
import { actionDeletetransitgatewayconnectpeer } from './modules/actionDeletetransitgatewayconnectpeer'
import { actionDeletetransitgatewaymulticastdomain } from './modules/actionDeletetransitgatewaymulticastdomain'
import { actionDeletetransitgatewaypeeringattachment } from './modules/actionDeletetransitgatewaypeeringattachment'
import { actionDeletetransitgatewaypolicytable } from './modules/actionDeletetransitgatewaypolicytable'
import { actionDeletetransitgatewayprefixlistreference } from './modules/actionDeletetransitgatewayprefixlistreference'
import { actionDeletetransitgatewayroute } from './modules/actionDeletetransitgatewayroute'
import { actionDeletetransitgatewayroutetable } from './modules/actionDeletetransitgatewayroutetable'
import { actionDeletetransitgatewayroutetableannouncement } from './modules/actionDeletetransitgatewayroutetableannouncement'
import { actionDeletetransitgatewayvpcattachment } from './modules/actionDeletetransitgatewayvpcattachment'
import { actionDeleteverifiedaccessendpoint } from './modules/actionDeleteverifiedaccessendpoint'
import { actionDeleteverifiedaccessgroup } from './modules/actionDeleteverifiedaccessgroup'
import { actionDeleteverifiedaccessinstance } from './modules/actionDeleteverifiedaccessinstance'
import { actionDeleteverifiedaccesstrustprovider } from './modules/actionDeleteverifiedaccesstrustprovider'
import { actionDeletevolume } from './modules/actionDeletevolume'
import { actionDeletevpc } from './modules/actionDeletevpc'
import { actionDeletevpcendpointconnectionnotifications } from './modules/actionDeletevpcendpointconnectionnotifications'
import { actionDeletevpcendpointserviceconfigurations } from './modules/actionDeletevpcendpointserviceconfigurations'
import { actionDeletevpcendpoints } from './modules/actionDeletevpcendpoints'
import { actionDeletevpcpeeringconnection } from './modules/actionDeletevpcpeeringconnection'
import { actionDeletevpnconnection } from './modules/actionDeletevpnconnection'
import { actionDeletevpnconnectionroute } from './modules/actionDeletevpnconnectionroute'
import { actionDeletevpngateway } from './modules/actionDeletevpngateway'
import { actionDeprovisionbyoipcidr } from './modules/actionDeprovisionbyoipcidr'
import { actionDeprovisionipampoolcidr } from './modules/actionDeprovisionipampoolcidr'
import { actionDeprovisionpublicipv4poolcidr } from './modules/actionDeprovisionpublicipv4poolcidr'
import { actionDeregisterimage } from './modules/actionDeregisterimage'
import { actionDeregisterinstanceeventnotificationattributes } from './modules/actionDeregisterinstanceeventnotificationattributes'
import { actionDeregistertransitgatewaymulticastgroupmembers } from './modules/actionDeregistertransitgatewaymulticastgroupmembers'
import { actionDeregistertransitgatewaymulticastgroupsources } from './modules/actionDeregistertransitgatewaymulticastgroupsources'
import { actionDescribeaccountattributes } from './modules/actionDescribeaccountattributes'
import { actionDescribeaddresstransfers } from './modules/actionDescribeaddresstransfers'
import { actionDescribeaddresses } from './modules/actionDescribeaddresses'
import { actionDescribeaddressesattribute } from './modules/actionDescribeaddressesattribute'
import { actionDescribeaggregateidformat } from './modules/actionDescribeaggregateidformat'
import { actionDescribeavailabilityzones } from './modules/actionDescribeavailabilityzones'
import { actionDescribeawsnetworkperformancemetricsubscriptions } from './modules/actionDescribeawsnetworkperformancemetricsubscriptions'
import { actionDescribebundletasks } from './modules/actionDescribebundletasks'
import { actionDescribebyoipcidrs } from './modules/actionDescribebyoipcidrs'
import { actionDescribecapacityreservationfleets } from './modules/actionDescribecapacityreservationfleets'
import { actionDescribecapacityreservations } from './modules/actionDescribecapacityreservations'
import { actionDescribecarriergateways } from './modules/actionDescribecarriergateways'
import { actionDescribeclassiclinkinstances } from './modules/actionDescribeclassiclinkinstances'
import { actionDescribeclientvpnauthorizationrules } from './modules/actionDescribeclientvpnauthorizationrules'
import { actionDescribeclientvpnconnections } from './modules/actionDescribeclientvpnconnections'
import { actionDescribeclientvpnendpoints } from './modules/actionDescribeclientvpnendpoints'
import { actionDescribeclientvpnroutes } from './modules/actionDescribeclientvpnroutes'
import { actionDescribeclientvpntargetnetworks } from './modules/actionDescribeclientvpntargetnetworks'
import { actionDescribecoippools } from './modules/actionDescribecoippools'
import { actionDescribeconversiontasks } from './modules/actionDescribeconversiontasks'
import { actionDescribecustomergateways } from './modules/actionDescribecustomergateways'
import { actionDescribedhcpoptions } from './modules/actionDescribedhcpoptions'
import { actionDescribeegressonlyinternetgateways } from './modules/actionDescribeegressonlyinternetgateways'
import { actionDescribeelasticgpus } from './modules/actionDescribeelasticgpus'
import { actionDescribeexportimagetasks } from './modules/actionDescribeexportimagetasks'
import { actionDescribeexporttasks } from './modules/actionDescribeexporttasks'
import { actionDescribefastlaunchimages } from './modules/actionDescribefastlaunchimages'
import { actionDescribefastsnapshotrestores } from './modules/actionDescribefastsnapshotrestores'
import { actionDescribefleethistory } from './modules/actionDescribefleethistory'
import { actionDescribefleetinstances } from './modules/actionDescribefleetinstances'
import { actionDescribefleets } from './modules/actionDescribefleets'
import { actionDescribeflowlogs } from './modules/actionDescribeflowlogs'
import { actionDescribefpgaimageattribute } from './modules/actionDescribefpgaimageattribute'
import { actionDescribefpgaimages } from './modules/actionDescribefpgaimages'
import { actionDescribehostreservationofferings } from './modules/actionDescribehostreservationofferings'
import { actionDescribehostreservations } from './modules/actionDescribehostreservations'
import { actionDescribehosts } from './modules/actionDescribehosts'
import { actionDescribeiaminstanceprofileassociations } from './modules/actionDescribeiaminstanceprofileassociations'
import { actionDescribeidformat } from './modules/actionDescribeidformat'
import { actionDescribeidentityidformat } from './modules/actionDescribeidentityidformat'
import { actionDescribeimageattribute } from './modules/actionDescribeimageattribute'
import { actionDescribeimages } from './modules/actionDescribeimages'
import { actionDescribeimportimagetasks } from './modules/actionDescribeimportimagetasks'
import { actionDescribeimportsnapshottasks } from './modules/actionDescribeimportsnapshottasks'
import { actionDescribeinstanceattribute } from './modules/actionDescribeinstanceattribute'
import { actionDescribeinstancecreditspecifications } from './modules/actionDescribeinstancecreditspecifications'
import { actionDescribeinstanceeventnotificationattributes } from './modules/actionDescribeinstanceeventnotificationattributes'
import { actionDescribeinstanceeventwindows } from './modules/actionDescribeinstanceeventwindows'
import { actionDescribeinstancestatus } from './modules/actionDescribeinstancestatus'
import { actionDescribeinstancetypeofferings } from './modules/actionDescribeinstancetypeofferings'
import { actionDescribeinstancetypes } from './modules/actionDescribeinstancetypes'
import { actionDescribeinstances } from './modules/actionDescribeinstances'
import { actionDescribeinternetgateways } from './modules/actionDescribeinternetgateways'
import { actionDescribeipampools } from './modules/actionDescribeipampools'
import { actionDescribeipamresourcediscoveries } from './modules/actionDescribeipamresourcediscoveries'
import { actionDescribeipamresourcediscoveryassociations } from './modules/actionDescribeipamresourcediscoveryassociations'
import { actionDescribeipamscopes } from './modules/actionDescribeipamscopes'
import { actionDescribeipams } from './modules/actionDescribeipams'
import { actionDescribeipv6pools } from './modules/actionDescribeipv6pools'
import { actionDescribekeypairs } from './modules/actionDescribekeypairs'
import { actionDescribelaunchtemplateversions } from './modules/actionDescribelaunchtemplateversions'
import { actionDescribelaunchtemplates } from './modules/actionDescribelaunchtemplates'
import { actionDescribelocalgatewayroutetablevirtualinterfacegroupassociations } from './modules/actionDescribelocalgatewayroutetablevirtualinterfacegroupassociations'
import { actionDescribelocalgatewayroutetablevpcassociations } from './modules/actionDescribelocalgatewayroutetablevpcassociations'
import { actionDescribelocalgatewayroutetables } from './modules/actionDescribelocalgatewayroutetables'
import { actionDescribelocalgatewayvirtualinterfacegroups } from './modules/actionDescribelocalgatewayvirtualinterfacegroups'
import { actionDescribelocalgatewayvirtualinterfaces } from './modules/actionDescribelocalgatewayvirtualinterfaces'
import { actionDescribelocalgateways } from './modules/actionDescribelocalgateways'
import { actionDescribemanagedprefixlists } from './modules/actionDescribemanagedprefixlists'
import { actionDescribemovingaddresses } from './modules/actionDescribemovingaddresses'
import { actionDescribenatgateways } from './modules/actionDescribenatgateways'
import { actionDescribenetworkacls } from './modules/actionDescribenetworkacls'
import { actionDescribenetworkinsightsaccessscopeanalyses } from './modules/actionDescribenetworkinsightsaccessscopeanalyses'
import { actionDescribenetworkinsightsaccessscopes } from './modules/actionDescribenetworkinsightsaccessscopes'
import { actionDescribenetworkinsightsanalyses } from './modules/actionDescribenetworkinsightsanalyses'
import { actionDescribenetworkinsightspaths } from './modules/actionDescribenetworkinsightspaths'
import { actionDescribenetworkinterfaceattribute } from './modules/actionDescribenetworkinterfaceattribute'
import { actionDescribenetworkinterfacepermissions } from './modules/actionDescribenetworkinterfacepermissions'
import { actionDescribenetworkinterfaces } from './modules/actionDescribenetworkinterfaces'
import { actionDescribeplacementgroups } from './modules/actionDescribeplacementgroups'
import { actionDescribeprefixlists } from './modules/actionDescribeprefixlists'
import { actionDescribeprincipalidformat } from './modules/actionDescribeprincipalidformat'
import { actionDescribepublicipv4pools } from './modules/actionDescribepublicipv4pools'
import { actionDescriberegions } from './modules/actionDescriberegions'
import { actionDescribereplacerootvolumetasks } from './modules/actionDescribereplacerootvolumetasks'
import { actionDescribereservedinstances } from './modules/actionDescribereservedinstances'
import { actionDescribereservedinstanceslistings } from './modules/actionDescribereservedinstanceslistings'
import { actionDescribereservedinstancesmodifications } from './modules/actionDescribereservedinstancesmodifications'
import { actionDescribereservedinstancesofferings } from './modules/actionDescribereservedinstancesofferings'
import { actionDescriberoutetables } from './modules/actionDescriberoutetables'
import { actionDescribescheduledinstanceavailability } from './modules/actionDescribescheduledinstanceavailability'
import { actionDescribescheduledinstances } from './modules/actionDescribescheduledinstances'
import { actionDescribesecuritygroupreferences } from './modules/actionDescribesecuritygroupreferences'
import { actionDescribesecuritygrouprules } from './modules/actionDescribesecuritygrouprules'
import { actionDescribesecuritygroups } from './modules/actionDescribesecuritygroups'
import { actionDescribesnapshotattribute } from './modules/actionDescribesnapshotattribute'
import { actionDescribesnapshottierstatus } from './modules/actionDescribesnapshottierstatus'
import { actionDescribesnapshots } from './modules/actionDescribesnapshots'
import { actionDescribespotdatafeedsubscription } from './modules/actionDescribespotdatafeedsubscription'
import { actionDescribespotfleetinstances } from './modules/actionDescribespotfleetinstances'
import { actionDescribespotfleetrequesthistory } from './modules/actionDescribespotfleetrequesthistory'
import { actionDescribespotfleetrequests } from './modules/actionDescribespotfleetrequests'
import { actionDescribespotinstancerequests } from './modules/actionDescribespotinstancerequests'
import { actionDescribespotpricehistory } from './modules/actionDescribespotpricehistory'
import { actionDescribestalesecuritygroups } from './modules/actionDescribestalesecuritygroups'
import { actionDescribestoreimagetasks } from './modules/actionDescribestoreimagetasks'
import { actionDescribesubnets } from './modules/actionDescribesubnets'
import { actionDescribetags } from './modules/actionDescribetags'
import { actionDescribetrafficmirrorfilters } from './modules/actionDescribetrafficmirrorfilters'
import { actionDescribetrafficmirrorsessions } from './modules/actionDescribetrafficmirrorsessions'
import { actionDescribetrafficmirrortargets } from './modules/actionDescribetrafficmirrortargets'
import { actionDescribetransitgatewayattachments } from './modules/actionDescribetransitgatewayattachments'
import { actionDescribetransitgatewayconnectpeers } from './modules/actionDescribetransitgatewayconnectpeers'
import { actionDescribetransitgatewayconnects } from './modules/actionDescribetransitgatewayconnects'
import { actionDescribetransitgatewaymulticastdomains } from './modules/actionDescribetransitgatewaymulticastdomains'
import { actionDescribetransitgatewaypeeringattachments } from './modules/actionDescribetransitgatewaypeeringattachments'
import { actionDescribetransitgatewaypolicytables } from './modules/actionDescribetransitgatewaypolicytables'
import { actionDescribetransitgatewayroutetableannouncements } from './modules/actionDescribetransitgatewayroutetableannouncements'
import { actionDescribetransitgatewayroutetables } from './modules/actionDescribetransitgatewayroutetables'
import { actionDescribetransitgatewayvpcattachments } from './modules/actionDescribetransitgatewayvpcattachments'
import { actionDescribetransitgateways } from './modules/actionDescribetransitgateways'
import { actionDescribetrunkinterfaceassociations } from './modules/actionDescribetrunkinterfaceassociations'
import { actionDescribeverifiedaccessendpoints } from './modules/actionDescribeverifiedaccessendpoints'
import { actionDescribeverifiedaccessgroups } from './modules/actionDescribeverifiedaccessgroups'
import { actionDescribeverifiedaccessinstanceloggingconfigurations } from './modules/actionDescribeverifiedaccessinstanceloggingconfigurations'
import { actionDescribeverifiedaccessinstances } from './modules/actionDescribeverifiedaccessinstances'
import { actionDescribeverifiedaccesstrustproviders } from './modules/actionDescribeverifiedaccesstrustproviders'
import { actionDescribevolumeattribute } from './modules/actionDescribevolumeattribute'
import { actionDescribevolumestatus } from './modules/actionDescribevolumestatus'
import { actionDescribevolumes } from './modules/actionDescribevolumes'
import { actionDescribevolumesmodifications } from './modules/actionDescribevolumesmodifications'
import { actionDescribevpcattribute } from './modules/actionDescribevpcattribute'
import { actionDescribevpcclassiclink } from './modules/actionDescribevpcclassiclink'
import { actionDescribevpcclassiclinkdnssupport } from './modules/actionDescribevpcclassiclinkdnssupport'
import { actionDescribevpcendpointconnectionnotifications } from './modules/actionDescribevpcendpointconnectionnotifications'
import { actionDescribevpcendpointconnections } from './modules/actionDescribevpcendpointconnections'
import { actionDescribevpcendpointserviceconfigurations } from './modules/actionDescribevpcendpointserviceconfigurations'
import { actionDescribevpcendpointservicepermissions } from './modules/actionDescribevpcendpointservicepermissions'
import { actionDescribevpcendpointservices } from './modules/actionDescribevpcendpointservices'
import { actionDescribevpcendpoints } from './modules/actionDescribevpcendpoints'
import { actionDescribevpcpeeringconnections } from './modules/actionDescribevpcpeeringconnections'
import { actionDescribevpcs } from './modules/actionDescribevpcs'
import { actionDescribevpnconnections } from './modules/actionDescribevpnconnections'
import { actionDescribevpngateways } from './modules/actionDescribevpngateways'
import { actionDetachclassiclinkvpc } from './modules/actionDetachclassiclinkvpc'
import { actionDetachinternetgateway } from './modules/actionDetachinternetgateway'
import { actionDetachnetworkinterface } from './modules/actionDetachnetworkinterface'
import { actionDetachverifiedaccesstrustprovider } from './modules/actionDetachverifiedaccesstrustprovider'
import { actionDetachvolume } from './modules/actionDetachvolume'
import { actionDetachvpngateway } from './modules/actionDetachvpngateway'
import { actionDisableaddresstransfer } from './modules/actionDisableaddresstransfer'
import { actionDisableawsnetworkperformancemetricsubscription } from './modules/actionDisableawsnetworkperformancemetricsubscription'
import { actionDisableebsencryptionbydefault } from './modules/actionDisableebsencryptionbydefault'
import { actionDisablefastlaunch } from './modules/actionDisablefastlaunch'
import { actionDisablefastsnapshotrestores } from './modules/actionDisablefastsnapshotrestores'
import { actionDisableimagedeprecation } from './modules/actionDisableimagedeprecation'
import { actionDisableipamorganizationadminaccount } from './modules/actionDisableipamorganizationadminaccount'
import { actionDisableserialconsoleaccess } from './modules/actionDisableserialconsoleaccess'
import { actionDisabletransitgatewayroutetablepropagation } from './modules/actionDisabletransitgatewayroutetablepropagation'
import { actionDisablevgwroutepropagation } from './modules/actionDisablevgwroutepropagation'
import { actionDisablevpcclassiclink } from './modules/actionDisablevpcclassiclink'
import { actionDisablevpcclassiclinkdnssupport } from './modules/actionDisablevpcclassiclinkdnssupport'
import { actionDisassociateaddress } from './modules/actionDisassociateaddress'
import { actionDisassociateclientvpntargetnetwork } from './modules/actionDisassociateclientvpntargetnetwork'
import { actionDisassociateenclavecertificateiamrole } from './modules/actionDisassociateenclavecertificateiamrole'
import { actionDisassociateiaminstanceprofile } from './modules/actionDisassociateiaminstanceprofile'
import { actionDisassociateinstanceeventwindow } from './modules/actionDisassociateinstanceeventwindow'
import { actionDisassociateipamresourcediscovery } from './modules/actionDisassociateipamresourcediscovery'
import { actionDisassociatenatgatewayaddress } from './modules/actionDisassociatenatgatewayaddress'
import { actionDisassociateroutetable } from './modules/actionDisassociateroutetable'
import { actionDisassociatesubnetcidrblock } from './modules/actionDisassociatesubnetcidrblock'
import { actionDisassociatetransitgatewaymulticastdomain } from './modules/actionDisassociatetransitgatewaymulticastdomain'
import { actionDisassociatetransitgatewaypolicytable } from './modules/actionDisassociatetransitgatewaypolicytable'
import { actionDisassociatetransitgatewayroutetable } from './modules/actionDisassociatetransitgatewayroutetable'
import { actionDisassociatetrunkinterface } from './modules/actionDisassociatetrunkinterface'
import { actionDisassociatevpccidrblock } from './modules/actionDisassociatevpccidrblock'
import { actionEnableaddresstransfer } from './modules/actionEnableaddresstransfer'
import { actionEnableawsnetworkperformancemetricsubscription } from './modules/actionEnableawsnetworkperformancemetricsubscription'
import { actionEnableebsencryptionbydefault } from './modules/actionEnableebsencryptionbydefault'
import { actionEnablefastlaunch } from './modules/actionEnablefastlaunch'
import { actionEnablefastsnapshotrestores } from './modules/actionEnablefastsnapshotrestores'
import { actionEnableimagedeprecation } from './modules/actionEnableimagedeprecation'
import { actionEnableipamorganizationadminaccount } from './modules/actionEnableipamorganizationadminaccount'
import { actionEnablereachabilityanalyzerorganizationsharing } from './modules/actionEnablereachabilityanalyzerorganizationsharing'
import { actionEnableserialconsoleaccess } from './modules/actionEnableserialconsoleaccess'
import { actionEnabletransitgatewayroutetablepropagation } from './modules/actionEnabletransitgatewayroutetablepropagation'
import { actionEnablevgwroutepropagation } from './modules/actionEnablevgwroutepropagation'
import { actionEnablevolumeio } from './modules/actionEnablevolumeio'
import { actionEnablevpcclassiclink } from './modules/actionEnablevpcclassiclink'
import { actionEnablevpcclassiclinkdnssupport } from './modules/actionEnablevpcclassiclinkdnssupport'
import { actionExportclientvpnclientcertificaterevocationlist } from './modules/actionExportclientvpnclientcertificaterevocationlist'
import { actionExportclientvpnclientconfiguration } from './modules/actionExportclientvpnclientconfiguration'
import { actionExportimage } from './modules/actionExportimage'
import { actionExporttransitgatewayroutes } from './modules/actionExporttransitgatewayroutes'
import { actionGetassociatedenclavecertificateiamroles } from './modules/actionGetassociatedenclavecertificateiamroles'
import { actionGetassociatedipv6poolcidrs } from './modules/actionGetassociatedipv6poolcidrs'
import { actionGetawsnetworkperformancedata } from './modules/actionGetawsnetworkperformancedata'
import { actionGetcapacityreservationusage } from './modules/actionGetcapacityreservationusage'
import { actionGetcoippoolusage } from './modules/actionGetcoippoolusage'
import { actionGetconsoleoutput } from './modules/actionGetconsoleoutput'
import { actionGetconsolescreenshot } from './modules/actionGetconsolescreenshot'
import { actionGetdefaultcreditspecification } from './modules/actionGetdefaultcreditspecification'
import { actionGetebsdefaultkmskeyid } from './modules/actionGetebsdefaultkmskeyid'
import { actionGetebsencryptionbydefault } from './modules/actionGetebsencryptionbydefault'
import { actionGetflowlogsintegrationtemplate } from './modules/actionGetflowlogsintegrationtemplate'
import { actionGetgroupsforcapacityreservation } from './modules/actionGetgroupsforcapacityreservation'
import { actionGethostreservationpurchasepreview } from './modules/actionGethostreservationpurchasepreview'
import { actionGetinstancetypesfrominstancerequirements } from './modules/actionGetinstancetypesfrominstancerequirements'
import { actionGetinstanceuefidata } from './modules/actionGetinstanceuefidata'
import { actionGetipamaddresshistory } from './modules/actionGetipamaddresshistory'
import { actionGetipamdiscoveredaccounts } from './modules/actionGetipamdiscoveredaccounts'
import { actionGetipamdiscoveredresourcecidrs } from './modules/actionGetipamdiscoveredresourcecidrs'
import { actionGetipampoolallocations } from './modules/actionGetipampoolallocations'
import { actionGetipampoolcidrs } from './modules/actionGetipampoolcidrs'
import { actionGetipamresourcecidrs } from './modules/actionGetipamresourcecidrs'
import { actionGetlaunchtemplatedata } from './modules/actionGetlaunchtemplatedata'
import { actionGetmanagedprefixlistassociations } from './modules/actionGetmanagedprefixlistassociations'
import { actionGetmanagedprefixlistentries } from './modules/actionGetmanagedprefixlistentries'
import { actionGetnetworkinsightsaccessscopeanalysisfindings } from './modules/actionGetnetworkinsightsaccessscopeanalysisfindings'
import { actionGetnetworkinsightsaccessscopecontent } from './modules/actionGetnetworkinsightsaccessscopecontent'
import { actionGetpassworddata } from './modules/actionGetpassworddata'
import { actionGetreservedinstancesexchangequote } from './modules/actionGetreservedinstancesexchangequote'
import { actionGetserialconsoleaccessstatus } from './modules/actionGetserialconsoleaccessstatus'
import { actionGetspotplacementscores } from './modules/actionGetspotplacementscores'
import { actionGetsubnetcidrreservations } from './modules/actionGetsubnetcidrreservations'
import { actionGettransitgatewayattachmentpropagations } from './modules/actionGettransitgatewayattachmentpropagations'
import { actionGettransitgatewaymulticastdomainassociations } from './modules/actionGettransitgatewaymulticastdomainassociations'
import { actionGettransitgatewaypolicytableassociations } from './modules/actionGettransitgatewaypolicytableassociations'
import { actionGettransitgatewaypolicytableentries } from './modules/actionGettransitgatewaypolicytableentries'
import { actionGettransitgatewayprefixlistreferences } from './modules/actionGettransitgatewayprefixlistreferences'
import { actionGettransitgatewayroutetableassociations } from './modules/actionGettransitgatewayroutetableassociations'
import { actionGettransitgatewayroutetablepropagations } from './modules/actionGettransitgatewayroutetablepropagations'
import { actionGetverifiedaccessendpointpolicy } from './modules/actionGetverifiedaccessendpointpolicy'
import { actionGetverifiedaccessgrouppolicy } from './modules/actionGetverifiedaccessgrouppolicy'
import { actionGetvpnconnectiondevicesampleconfiguration } from './modules/actionGetvpnconnectiondevicesampleconfiguration'
import { actionGetvpnconnectiondevicetypes } from './modules/actionGetvpnconnectiondevicetypes'
import { actionGetvpntunnelreplacementstatus } from './modules/actionGetvpntunnelreplacementstatus'
import { actionImportclientvpnclientcertificaterevocationlist } from './modules/actionImportclientvpnclientcertificaterevocationlist'
import { actionImportimage } from './modules/actionImportimage'
import { actionImportinstance } from './modules/actionImportinstance'
import { actionImportkeypair } from './modules/actionImportkeypair'
import { actionImportsnapshot } from './modules/actionImportsnapshot'
import { actionImportvolume } from './modules/actionImportvolume'
import { actionListimagesinrecyclebin } from './modules/actionListimagesinrecyclebin'
import { actionListsnapshotsinrecyclebin } from './modules/actionListsnapshotsinrecyclebin'
import { actionModifyaddressattribute } from './modules/actionModifyaddressattribute'
import { actionModifyavailabilityzonegroup } from './modules/actionModifyavailabilityzonegroup'
import { actionModifycapacityreservation } from './modules/actionModifycapacityreservation'
import { actionModifycapacityreservationfleet } from './modules/actionModifycapacityreservationfleet'
import { actionModifyclientvpnendpoint } from './modules/actionModifyclientvpnendpoint'
import { actionModifydefaultcreditspecification } from './modules/actionModifydefaultcreditspecification'
import { actionModifyebsdefaultkmskeyid } from './modules/actionModifyebsdefaultkmskeyid'
import { actionModifyfleet } from './modules/actionModifyfleet'
import { actionModifyfpgaimageattribute } from './modules/actionModifyfpgaimageattribute'
import { actionModifyhosts } from './modules/actionModifyhosts'
import { actionModifyidformat } from './modules/actionModifyidformat'
import { actionModifyidentityidformat } from './modules/actionModifyidentityidformat'
import { actionModifyimageattribute } from './modules/actionModifyimageattribute'
import { actionModifyinstanceattribute } from './modules/actionModifyinstanceattribute'
import { actionModifyinstancecapacityreservationattributes } from './modules/actionModifyinstancecapacityreservationattributes'
import { actionModifyinstancecreditspecification } from './modules/actionModifyinstancecreditspecification'
import { actionModifyinstanceeventstarttime } from './modules/actionModifyinstanceeventstarttime'
import { actionModifyinstanceeventwindow } from './modules/actionModifyinstanceeventwindow'
import { actionModifyinstancemaintenanceoptions } from './modules/actionModifyinstancemaintenanceoptions'
import { actionModifyinstancemetadataoptions } from './modules/actionModifyinstancemetadataoptions'
import { actionModifyinstanceplacement } from './modules/actionModifyinstanceplacement'
import { actionModifyipam } from './modules/actionModifyipam'
import { actionModifyipampool } from './modules/actionModifyipampool'
import { actionModifyipamresourcecidr } from './modules/actionModifyipamresourcecidr'
import { actionModifyipamresourcediscovery } from './modules/actionModifyipamresourcediscovery'
import { actionModifyipamscope } from './modules/actionModifyipamscope'
import { actionModifylaunchtemplate } from './modules/actionModifylaunchtemplate'
import { actionModifylocalgatewayroute } from './modules/actionModifylocalgatewayroute'
import { actionModifymanagedprefixlist } from './modules/actionModifymanagedprefixlist'
import { actionModifynetworkinterfaceattribute } from './modules/actionModifynetworkinterfaceattribute'
import { actionModifyprivatednsnameoptions } from './modules/actionModifyprivatednsnameoptions'
import { actionModifyreservedinstances } from './modules/actionModifyreservedinstances'
import { actionModifysecuritygrouprules } from './modules/actionModifysecuritygrouprules'
import { actionModifysnapshotattribute } from './modules/actionModifysnapshotattribute'
import { actionModifysnapshottier } from './modules/actionModifysnapshottier'
import { actionModifyspotfleetrequest } from './modules/actionModifyspotfleetrequest'
import { actionModifysubnetattribute } from './modules/actionModifysubnetattribute'
import { actionModifytrafficmirrorfilternetworkservices } from './modules/actionModifytrafficmirrorfilternetworkservices'
import { actionModifytrafficmirrorfilterrule } from './modules/actionModifytrafficmirrorfilterrule'
import { actionModifytrafficmirrorsession } from './modules/actionModifytrafficmirrorsession'
import { actionModifytransitgateway } from './modules/actionModifytransitgateway'
import { actionModifytransitgatewayprefixlistreference } from './modules/actionModifytransitgatewayprefixlistreference'
import { actionModifytransitgatewayvpcattachment } from './modules/actionModifytransitgatewayvpcattachment'
import { actionModifyverifiedaccessendpoint } from './modules/actionModifyverifiedaccessendpoint'
import { actionModifyverifiedaccessendpointpolicy } from './modules/actionModifyverifiedaccessendpointpolicy'
import { actionModifyverifiedaccessgroup } from './modules/actionModifyverifiedaccessgroup'
import { actionModifyverifiedaccessgrouppolicy } from './modules/actionModifyverifiedaccessgrouppolicy'
import { actionModifyverifiedaccessinstance } from './modules/actionModifyverifiedaccessinstance'
import { actionModifyverifiedaccessinstanceloggingconfiguration } from './modules/actionModifyverifiedaccessinstanceloggingconfiguration'
import { actionModifyverifiedaccesstrustprovider } from './modules/actionModifyverifiedaccesstrustprovider'
import { actionModifyvolume } from './modules/actionModifyvolume'
import { actionModifyvolumeattribute } from './modules/actionModifyvolumeattribute'
import { actionModifyvpcattribute } from './modules/actionModifyvpcattribute'
import { actionModifyvpcendpoint } from './modules/actionModifyvpcendpoint'
import { actionModifyvpcendpointconnectionnotification } from './modules/actionModifyvpcendpointconnectionnotification'
import { actionModifyvpcendpointserviceconfiguration } from './modules/actionModifyvpcendpointserviceconfiguration'
import { actionModifyvpcendpointservicepayerresponsibility } from './modules/actionModifyvpcendpointservicepayerresponsibility'
import { actionModifyvpcendpointservicepermissions } from './modules/actionModifyvpcendpointservicepermissions'
import { actionModifyvpcpeeringconnectionoptions } from './modules/actionModifyvpcpeeringconnectionoptions'
import { actionModifyvpctenancy } from './modules/actionModifyvpctenancy'
import { actionModifyvpnconnection } from './modules/actionModifyvpnconnection'
import { actionModifyvpnconnectionoptions } from './modules/actionModifyvpnconnectionoptions'
import { actionModifyvpntunnelcertificate } from './modules/actionModifyvpntunnelcertificate'
import { actionModifyvpntunneloptions } from './modules/actionModifyvpntunneloptions'
import { actionMonitorinstances } from './modules/actionMonitorinstances'
import { actionMoveaddresstovpc } from './modules/actionMoveaddresstovpc'
import { actionMovebyoipcidrtoipam } from './modules/actionMovebyoipcidrtoipam'
import { actionProvisionbyoipcidr } from './modules/actionProvisionbyoipcidr'
import { actionProvisionipampoolcidr } from './modules/actionProvisionipampoolcidr'
import { actionProvisionpublicipv4poolcidr } from './modules/actionProvisionpublicipv4poolcidr'
import { actionPurchasehostreservation } from './modules/actionPurchasehostreservation'
import { actionPurchasereservedinstancesoffering } from './modules/actionPurchasereservedinstancesoffering'
import { actionPurchasescheduledinstances } from './modules/actionPurchasescheduledinstances'
import { actionRebootinstances } from './modules/actionRebootinstances'
import { actionRegisterimage } from './modules/actionRegisterimage'
import { actionRegisterinstanceeventnotificationattributes } from './modules/actionRegisterinstanceeventnotificationattributes'
import { actionRegistertransitgatewaymulticastgroupmembers } from './modules/actionRegistertransitgatewaymulticastgroupmembers'
import { actionRegistertransitgatewaymulticastgroupsources } from './modules/actionRegistertransitgatewaymulticastgroupsources'
import { actionRejecttransitgatewaymulticastdomainassociations } from './modules/actionRejecttransitgatewaymulticastdomainassociations'
import { actionRejecttransitgatewaypeeringattachment } from './modules/actionRejecttransitgatewaypeeringattachment'
import { actionRejecttransitgatewayvpcattachment } from './modules/actionRejecttransitgatewayvpcattachment'
import { actionRejectvpcendpointconnections } from './modules/actionRejectvpcendpointconnections'
import { actionRejectvpcpeeringconnection } from './modules/actionRejectvpcpeeringconnection'
import { actionReleaseaddress } from './modules/actionReleaseaddress'
import { actionReleasehosts } from './modules/actionReleasehosts'
import { actionReleaseipampoolallocation } from './modules/actionReleaseipampoolallocation'
import { actionReplaceiaminstanceprofileassociation } from './modules/actionReplaceiaminstanceprofileassociation'
import { actionReplacenetworkaclassociation } from './modules/actionReplacenetworkaclassociation'
import { actionReplacenetworkaclentry } from './modules/actionReplacenetworkaclentry'
import { actionReplaceroute } from './modules/actionReplaceroute'
import { actionReplaceroutetableassociation } from './modules/actionReplaceroutetableassociation'
import { actionReplacetransitgatewayroute } from './modules/actionReplacetransitgatewayroute'
import { actionReplacevpntunnel } from './modules/actionReplacevpntunnel'
import { actionReportinstancestatus } from './modules/actionReportinstancestatus'
import { actionRequestspotfleet } from './modules/actionRequestspotfleet'
import { actionRequestspotinstances } from './modules/actionRequestspotinstances'
import { actionResetaddressattribute } from './modules/actionResetaddressattribute'
import { actionResetebsdefaultkmskeyid } from './modules/actionResetebsdefaultkmskeyid'
import { actionResetfpgaimageattribute } from './modules/actionResetfpgaimageattribute'
import { actionResetimageattribute } from './modules/actionResetimageattribute'
import { actionResetinstanceattribute } from './modules/actionResetinstanceattribute'
import { actionResetnetworkinterfaceattribute } from './modules/actionResetnetworkinterfaceattribute'
import { actionResetsnapshotattribute } from './modules/actionResetsnapshotattribute'
import { actionRestoreaddresstoclassic } from './modules/actionRestoreaddresstoclassic'
import { actionRestoreimagefromrecyclebin } from './modules/actionRestoreimagefromrecyclebin'
import { actionRestoremanagedprefixlistversion } from './modules/actionRestoremanagedprefixlistversion'
import { actionRestoresnapshotfromrecyclebin } from './modules/actionRestoresnapshotfromrecyclebin'
import { actionRestoresnapshottier } from './modules/actionRestoresnapshottier'
import { actionRevokeclientvpningress } from './modules/actionRevokeclientvpningress'
import { actionRevokesecuritygroupegress } from './modules/actionRevokesecuritygroupegress'
import { actionRevokesecuritygroupingress } from './modules/actionRevokesecuritygroupingress'
import { actionRuninstances } from './modules/actionRuninstances'
import { actionRunscheduledinstances } from './modules/actionRunscheduledinstances'
import { actionSearchlocalgatewayroutes } from './modules/actionSearchlocalgatewayroutes'
import { actionSearchtransitgatewaymulticastgroups } from './modules/actionSearchtransitgatewaymulticastgroups'
import { actionSearchtransitgatewayroutes } from './modules/actionSearchtransitgatewayroutes'
import { actionSenddiagnosticinterrupt } from './modules/actionSenddiagnosticinterrupt'
import { actionStartinstances } from './modules/actionStartinstances'
import { actionStartnetworkinsightsaccessscopeanalysis } from './modules/actionStartnetworkinsightsaccessscopeanalysis'
import { actionStartnetworkinsightsanalysis } from './modules/actionStartnetworkinsightsanalysis'
import { actionStartvpcendpointserviceprivatednsverification } from './modules/actionStartvpcendpointserviceprivatednsverification'
import { actionStopinstances } from './modules/actionStopinstances'
import { actionTerminateclientvpnconnections } from './modules/actionTerminateclientvpnconnections'
import { actionTerminateinstances } from './modules/actionTerminateinstances'
import { actionUnassignipv6addresses } from './modules/actionUnassignipv6addresses'
import { actionUnassignprivateipaddresses } from './modules/actionUnassignprivateipaddresses'
import { actionUnassignprivatenatgatewayaddress } from './modules/actionUnassignprivatenatgatewayaddress'
import { actionUnmonitorinstances } from './modules/actionUnmonitorinstances'
import { actionUpdatesecuritygroupruledescriptionsegress } from './modules/actionUpdatesecuritygroupruledescriptionsegress'
import { actionUpdatesecuritygroupruledescriptionsingress } from './modules/actionUpdatesecuritygroupruledescriptionsingress'
import { actionWithdrawbyoipcidr } from './modules/actionWithdrawbyoipcidr'

export const app = new Elysia()
  .use(actionAcceptaddresstransfer)
  .use(actionAcceptreservedinstancesexchangequote)
  .use(actionAccepttransitgatewaymulticastdomainassociations)
  .use(actionAccepttransitgatewaypeeringattachment)
  .use(actionAccepttransitgatewayvpcattachment)
  .use(actionAcceptvpcendpointconnections)
  .use(actionAcceptvpcpeeringconnection)
  .use(actionAdvertisebyoipcidr)
  .use(actionAllocateaddress)
  .use(actionAllocatehosts)
  .use(actionAllocateipampoolcidr)
  .use(actionApplysecuritygroupstoclientvpntargetnetwork)
  .use(actionAssignipv6addresses)
  .use(actionAssignprivateipaddresses)
  .use(actionAssignprivatenatgatewayaddress)
  .use(actionAssociateaddress)
  .use(actionAssociateclientvpntargetnetwork)
  .use(actionAssociatedhcpoptions)
  .use(actionAssociateenclavecertificateiamrole)
  .use(actionAssociateiaminstanceprofile)
  .use(actionAssociateinstanceeventwindow)
  .use(actionAssociateipamresourcediscovery)
  .use(actionAssociatenatgatewayaddress)
  .use(actionAssociateroutetable)
  .use(actionAssociatesubnetcidrblock)
  .use(actionAssociatetransitgatewaymulticastdomain)
  .use(actionAssociatetransitgatewaypolicytable)
  .use(actionAssociatetransitgatewayroutetable)
  .use(actionAssociatetrunkinterface)
  .use(actionAssociatevpccidrblock)
  .use(actionAttachclassiclinkvpc)
  .use(actionAttachinternetgateway)
  .use(actionAttachnetworkinterface)
  .use(actionAttachverifiedaccesstrustprovider)
  .use(actionAttachvolume)
  .use(actionAttachvpngateway)
  .use(actionAuthorizeclientvpningress)
  .use(actionAuthorizesecuritygroupegress)
  .use(actionAuthorizesecuritygroupingress)
  .use(actionBundleinstance)
  .use(actionCancelbundletask)
  .use(actionCancelcapacityreservation)
  .use(actionCancelcapacityreservationfleets)
  .use(actionCancelconversiontask)
  .use(actionCancelexporttask)
  .use(actionCancelimagelaunchpermission)
  .use(actionCancelimporttask)
  .use(actionCancelreservedinstanceslisting)
  .use(actionCancelspotfleetrequests)
  .use(actionCancelspotinstancerequests)
  .use(actionConfirmproductinstance)
  .use(actionCopyfpgaimage)
  .use(actionCopyimage)
  .use(actionCopysnapshot)
  .use(actionCreatecapacityreservation)
  .use(actionCreatecapacityreservationfleet)
  .use(actionCreatecarriergateway)
  .use(actionCreateclientvpnendpoint)
  .use(actionCreateclientvpnroute)
  .use(actionCreatecoipcidr)
  .use(actionCreatecoippool)
  .use(actionCreatecustomergateway)
  .use(actionCreatedefaultsubnet)
  .use(actionCreatedefaultvpc)
  .use(actionCreatedhcpoptions)
  .use(actionCreateegressonlyinternetgateway)
  .use(actionCreatefleet)
  .use(actionCreateflowlogs)
  .use(actionCreatefpgaimage)
  .use(actionCreateimage)
  .use(actionCreateinstanceeventwindow)
  .use(actionCreateinstanceexporttask)
  .use(actionCreateinternetgateway)
  .use(actionCreateipam)
  .use(actionCreateipampool)
  .use(actionCreateipamresourcediscovery)
  .use(actionCreateipamscope)
  .use(actionCreatekeypair)
  .use(actionCreatelaunchtemplate)
  .use(actionCreatelaunchtemplateversion)
  .use(actionCreatelocalgatewayroute)
  .use(actionCreatelocalgatewayroutetable)
  .use(actionCreatelocalgatewayroutetablevirtualinterfacegroupassociation)
  .use(actionCreatelocalgatewayroutetablevpcassociation)
  .use(actionCreatemanagedprefixlist)
  .use(actionCreatenatgateway)
  .use(actionCreatenetworkacl)
  .use(actionCreatenetworkaclentry)
  .use(actionCreatenetworkinsightsaccessscope)
  .use(actionCreatenetworkinsightspath)
  .use(actionCreatenetworkinterface)
  .use(actionCreatenetworkinterfacepermission)
  .use(actionCreateplacementgroup)
  .use(actionCreatepublicipv4pool)
  .use(actionCreatereplacerootvolumetask)
  .use(actionCreatereservedinstanceslisting)
  .use(actionCreaterestoreimagetask)
  .use(actionCreateroute)
  .use(actionCreateroutetable)
  .use(actionCreatesecuritygroup)
  .use(actionCreatesnapshot)
  .use(actionCreatesnapshots)
  .use(actionCreatespotdatafeedsubscription)
  .use(actionCreatestoreimagetask)
  .use(actionCreatesubnet)
  .use(actionCreatesubnetcidrreservation)
  .use(actionCreatetags)
  .use(actionCreatetrafficmirrorfilter)
  .use(actionCreatetrafficmirrorfilterrule)
  .use(actionCreatetrafficmirrorsession)
  .use(actionCreatetrafficmirrortarget)
  .use(actionCreatetransitgateway)
  .use(actionCreatetransitgatewayconnect)
  .use(actionCreatetransitgatewayconnectpeer)
  .use(actionCreatetransitgatewaymulticastdomain)
  .use(actionCreatetransitgatewaypeeringattachment)
  .use(actionCreatetransitgatewaypolicytable)
  .use(actionCreatetransitgatewayprefixlistreference)
  .use(actionCreatetransitgatewayroute)
  .use(actionCreatetransitgatewayroutetable)
  .use(actionCreatetransitgatewayroutetableannouncement)
  .use(actionCreatetransitgatewayvpcattachment)
  .use(actionCreateverifiedaccessendpoint)
  .use(actionCreateverifiedaccessgroup)
  .use(actionCreateverifiedaccessinstance)
  .use(actionCreateverifiedaccesstrustprovider)
  .use(actionCreatevolume)
  .use(actionCreatevpc)
  .use(actionCreatevpcendpoint)
  .use(actionCreatevpcendpointconnectionnotification)
  .use(actionCreatevpcendpointserviceconfiguration)
  .use(actionCreatevpcpeeringconnection)
  .use(actionCreatevpnconnection)
  .use(actionCreatevpnconnectionroute)
  .use(actionCreatevpngateway)
  .use(actionDeletecarriergateway)
  .use(actionDeleteclientvpnendpoint)
  .use(actionDeleteclientvpnroute)
  .use(actionDeletecoipcidr)
  .use(actionDeletecoippool)
  .use(actionDeletecustomergateway)
  .use(actionDeletedhcpoptions)
  .use(actionDeleteegressonlyinternetgateway)
  .use(actionDeletefleets)
  .use(actionDeleteflowlogs)
  .use(actionDeletefpgaimage)
  .use(actionDeleteinstanceeventwindow)
  .use(actionDeleteinternetgateway)
  .use(actionDeleteipam)
  .use(actionDeleteipampool)
  .use(actionDeleteipamresourcediscovery)
  .use(actionDeleteipamscope)
  .use(actionDeletekeypair)
  .use(actionDeletelaunchtemplate)
  .use(actionDeletelaunchtemplateversions)
  .use(actionDeletelocalgatewayroute)
  .use(actionDeletelocalgatewayroutetable)
  .use(actionDeletelocalgatewayroutetablevirtualinterfacegroupassociation)
  .use(actionDeletelocalgatewayroutetablevpcassociation)
  .use(actionDeletemanagedprefixlist)
  .use(actionDeletenatgateway)
  .use(actionDeletenetworkacl)
  .use(actionDeletenetworkaclentry)
  .use(actionDeletenetworkinsightsaccessscope)
  .use(actionDeletenetworkinsightsaccessscopeanalysis)
  .use(actionDeletenetworkinsightsanalysis)
  .use(actionDeletenetworkinsightspath)
  .use(actionDeletenetworkinterface)
  .use(actionDeletenetworkinterfacepermission)
  .use(actionDeleteplacementgroup)
  .use(actionDeletepublicipv4pool)
  .use(actionDeletequeuedreservedinstances)
  .use(actionDeleteroute)
  .use(actionDeleteroutetable)
  .use(actionDeletesecuritygroup)
  .use(actionDeletesnapshot)
  .use(actionDeletespotdatafeedsubscription)
  .use(actionDeletesubnet)
  .use(actionDeletesubnetcidrreservation)
  .use(actionDeletetags)
  .use(actionDeletetrafficmirrorfilter)
  .use(actionDeletetrafficmirrorfilterrule)
  .use(actionDeletetrafficmirrorsession)
  .use(actionDeletetrafficmirrortarget)
  .use(actionDeletetransitgateway)
  .use(actionDeletetransitgatewayconnect)
  .use(actionDeletetransitgatewayconnectpeer)
  .use(actionDeletetransitgatewaymulticastdomain)
  .use(actionDeletetransitgatewaypeeringattachment)
  .use(actionDeletetransitgatewaypolicytable)
  .use(actionDeletetransitgatewayprefixlistreference)
  .use(actionDeletetransitgatewayroute)
  .use(actionDeletetransitgatewayroutetable)
  .use(actionDeletetransitgatewayroutetableannouncement)
  .use(actionDeletetransitgatewayvpcattachment)
  .use(actionDeleteverifiedaccessendpoint)
  .use(actionDeleteverifiedaccessgroup)
  .use(actionDeleteverifiedaccessinstance)
  .use(actionDeleteverifiedaccesstrustprovider)
  .use(actionDeletevolume)
  .use(actionDeletevpc)
  .use(actionDeletevpcendpointconnectionnotifications)
  .use(actionDeletevpcendpointserviceconfigurations)
  .use(actionDeletevpcendpoints)
  .use(actionDeletevpcpeeringconnection)
  .use(actionDeletevpnconnection)
  .use(actionDeletevpnconnectionroute)
  .use(actionDeletevpngateway)
  .use(actionDeprovisionbyoipcidr)
  .use(actionDeprovisionipampoolcidr)
  .use(actionDeprovisionpublicipv4poolcidr)
  .use(actionDeregisterimage)
  .use(actionDeregisterinstanceeventnotificationattributes)
  .use(actionDeregistertransitgatewaymulticastgroupmembers)
  .use(actionDeregistertransitgatewaymulticastgroupsources)
  .use(actionDescribeaccountattributes)
  .use(actionDescribeaddresstransfers)
  .use(actionDescribeaddresses)
  .use(actionDescribeaddressesattribute)
  .use(actionDescribeaggregateidformat)
  .use(actionDescribeavailabilityzones)
  .use(actionDescribeawsnetworkperformancemetricsubscriptions)
  .use(actionDescribebundletasks)
  .use(actionDescribebyoipcidrs)
  .use(actionDescribecapacityreservationfleets)
  .use(actionDescribecapacityreservations)
  .use(actionDescribecarriergateways)
  .use(actionDescribeclassiclinkinstances)
  .use(actionDescribeclientvpnauthorizationrules)
  .use(actionDescribeclientvpnconnections)
  .use(actionDescribeclientvpnendpoints)
  .use(actionDescribeclientvpnroutes)
  .use(actionDescribeclientvpntargetnetworks)
  .use(actionDescribecoippools)
  .use(actionDescribeconversiontasks)
  .use(actionDescribecustomergateways)
  .use(actionDescribedhcpoptions)
  .use(actionDescribeegressonlyinternetgateways)
  .use(actionDescribeelasticgpus)
  .use(actionDescribeexportimagetasks)
  .use(actionDescribeexporttasks)
  .use(actionDescribefastlaunchimages)
  .use(actionDescribefastsnapshotrestores)
  .use(actionDescribefleethistory)
  .use(actionDescribefleetinstances)
  .use(actionDescribefleets)
  .use(actionDescribeflowlogs)
  .use(actionDescribefpgaimageattribute)
  .use(actionDescribefpgaimages)
  .use(actionDescribehostreservationofferings)
  .use(actionDescribehostreservations)
  .use(actionDescribehosts)
  .use(actionDescribeiaminstanceprofileassociations)
  .use(actionDescribeidformat)
  .use(actionDescribeidentityidformat)
  .use(actionDescribeimageattribute)
  .use(actionDescribeimages)
  .use(actionDescribeimportimagetasks)
  .use(actionDescribeimportsnapshottasks)
  .use(actionDescribeinstanceattribute)
  .use(actionDescribeinstancecreditspecifications)
  .use(actionDescribeinstanceeventnotificationattributes)
  .use(actionDescribeinstanceeventwindows)
  .use(actionDescribeinstancestatus)
  .use(actionDescribeinstancetypeofferings)
  .use(actionDescribeinstancetypes)
  .use(actionDescribeinstances)
  .use(actionDescribeinternetgateways)
  .use(actionDescribeipampools)
  .use(actionDescribeipamresourcediscoveries)
  .use(actionDescribeipamresourcediscoveryassociations)
  .use(actionDescribeipamscopes)
  .use(actionDescribeipams)
  .use(actionDescribeipv6pools)
  .use(actionDescribekeypairs)
  .use(actionDescribelaunchtemplateversions)
  .use(actionDescribelaunchtemplates)
  .use(actionDescribelocalgatewayroutetablevirtualinterfacegroupassociations)
  .use(actionDescribelocalgatewayroutetablevpcassociations)
  .use(actionDescribelocalgatewayroutetables)
  .use(actionDescribelocalgatewayvirtualinterfacegroups)
  .use(actionDescribelocalgatewayvirtualinterfaces)
  .use(actionDescribelocalgateways)
  .use(actionDescribemanagedprefixlists)
  .use(actionDescribemovingaddresses)
  .use(actionDescribenatgateways)
  .use(actionDescribenetworkacls)
  .use(actionDescribenetworkinsightsaccessscopeanalyses)
  .use(actionDescribenetworkinsightsaccessscopes)
  .use(actionDescribenetworkinsightsanalyses)
  .use(actionDescribenetworkinsightspaths)
  .use(actionDescribenetworkinterfaceattribute)
  .use(actionDescribenetworkinterfacepermissions)
  .use(actionDescribenetworkinterfaces)
  .use(actionDescribeplacementgroups)
  .use(actionDescribeprefixlists)
  .use(actionDescribeprincipalidformat)
  .use(actionDescribepublicipv4pools)
  .use(actionDescriberegions)
  .use(actionDescribereplacerootvolumetasks)
  .use(actionDescribereservedinstances)
  .use(actionDescribereservedinstanceslistings)
  .use(actionDescribereservedinstancesmodifications)
  .use(actionDescribereservedinstancesofferings)
  .use(actionDescriberoutetables)
  .use(actionDescribescheduledinstanceavailability)
  .use(actionDescribescheduledinstances)
  .use(actionDescribesecuritygroupreferences)
  .use(actionDescribesecuritygrouprules)
  .use(actionDescribesecuritygroups)
  .use(actionDescribesnapshotattribute)
  .use(actionDescribesnapshottierstatus)
  .use(actionDescribesnapshots)
  .use(actionDescribespotdatafeedsubscription)
  .use(actionDescribespotfleetinstances)
  .use(actionDescribespotfleetrequesthistory)
  .use(actionDescribespotfleetrequests)
  .use(actionDescribespotinstancerequests)
  .use(actionDescribespotpricehistory)
  .use(actionDescribestalesecuritygroups)
  .use(actionDescribestoreimagetasks)
  .use(actionDescribesubnets)
  .use(actionDescribetags)
  .use(actionDescribetrafficmirrorfilters)
  .use(actionDescribetrafficmirrorsessions)
  .use(actionDescribetrafficmirrortargets)
  .use(actionDescribetransitgatewayattachments)
  .use(actionDescribetransitgatewayconnectpeers)
  .use(actionDescribetransitgatewayconnects)
  .use(actionDescribetransitgatewaymulticastdomains)
  .use(actionDescribetransitgatewaypeeringattachments)
  .use(actionDescribetransitgatewaypolicytables)
  .use(actionDescribetransitgatewayroutetableannouncements)
  .use(actionDescribetransitgatewayroutetables)
  .use(actionDescribetransitgatewayvpcattachments)
  .use(actionDescribetransitgateways)
  .use(actionDescribetrunkinterfaceassociations)
  .use(actionDescribeverifiedaccessendpoints)
  .use(actionDescribeverifiedaccessgroups)
  .use(actionDescribeverifiedaccessinstanceloggingconfigurations)
  .use(actionDescribeverifiedaccessinstances)
  .use(actionDescribeverifiedaccesstrustproviders)
  .use(actionDescribevolumeattribute)
  .use(actionDescribevolumestatus)
  .use(actionDescribevolumes)
  .use(actionDescribevolumesmodifications)
  .use(actionDescribevpcattribute)
  .use(actionDescribevpcclassiclink)
  .use(actionDescribevpcclassiclinkdnssupport)
  .use(actionDescribevpcendpointconnectionnotifications)
  .use(actionDescribevpcendpointconnections)
  .use(actionDescribevpcendpointserviceconfigurations)
  .use(actionDescribevpcendpointservicepermissions)
  .use(actionDescribevpcendpointservices)
  .use(actionDescribevpcendpoints)
  .use(actionDescribevpcpeeringconnections)
  .use(actionDescribevpcs)
  .use(actionDescribevpnconnections)
  .use(actionDescribevpngateways)
  .use(actionDetachclassiclinkvpc)
  .use(actionDetachinternetgateway)
  .use(actionDetachnetworkinterface)
  .use(actionDetachverifiedaccesstrustprovider)
  .use(actionDetachvolume)
  .use(actionDetachvpngateway)
  .use(actionDisableaddresstransfer)
  .use(actionDisableawsnetworkperformancemetricsubscription)
  .use(actionDisableebsencryptionbydefault)
  .use(actionDisablefastlaunch)
  .use(actionDisablefastsnapshotrestores)
  .use(actionDisableimagedeprecation)
  .use(actionDisableipamorganizationadminaccount)
  .use(actionDisableserialconsoleaccess)
  .use(actionDisabletransitgatewayroutetablepropagation)
  .use(actionDisablevgwroutepropagation)
  .use(actionDisablevpcclassiclink)
  .use(actionDisablevpcclassiclinkdnssupport)
  .use(actionDisassociateaddress)
  .use(actionDisassociateclientvpntargetnetwork)
  .use(actionDisassociateenclavecertificateiamrole)
  .use(actionDisassociateiaminstanceprofile)
  .use(actionDisassociateinstanceeventwindow)
  .use(actionDisassociateipamresourcediscovery)
  .use(actionDisassociatenatgatewayaddress)
  .use(actionDisassociateroutetable)
  .use(actionDisassociatesubnetcidrblock)
  .use(actionDisassociatetransitgatewaymulticastdomain)
  .use(actionDisassociatetransitgatewaypolicytable)
  .use(actionDisassociatetransitgatewayroutetable)
  .use(actionDisassociatetrunkinterface)
  .use(actionDisassociatevpccidrblock)
  .use(actionEnableaddresstransfer)
  .use(actionEnableawsnetworkperformancemetricsubscription)
  .use(actionEnableebsencryptionbydefault)
  .use(actionEnablefastlaunch)
  .use(actionEnablefastsnapshotrestores)
  .use(actionEnableimagedeprecation)
  .use(actionEnableipamorganizationadminaccount)
  .use(actionEnablereachabilityanalyzerorganizationsharing)
  .use(actionEnableserialconsoleaccess)
  .use(actionEnabletransitgatewayroutetablepropagation)
  .use(actionEnablevgwroutepropagation)
  .use(actionEnablevolumeio)
  .use(actionEnablevpcclassiclink)
  .use(actionEnablevpcclassiclinkdnssupport)
  .use(actionExportclientvpnclientcertificaterevocationlist)
  .use(actionExportclientvpnclientconfiguration)
  .use(actionExportimage)
  .use(actionExporttransitgatewayroutes)
  .use(actionGetassociatedenclavecertificateiamroles)
  .use(actionGetassociatedipv6poolcidrs)
  .use(actionGetawsnetworkperformancedata)
  .use(actionGetcapacityreservationusage)
  .use(actionGetcoippoolusage)
  .use(actionGetconsoleoutput)
  .use(actionGetconsolescreenshot)
  .use(actionGetdefaultcreditspecification)
  .use(actionGetebsdefaultkmskeyid)
  .use(actionGetebsencryptionbydefault)
  .use(actionGetflowlogsintegrationtemplate)
  .use(actionGetgroupsforcapacityreservation)
  .use(actionGethostreservationpurchasepreview)
  .use(actionGetinstancetypesfrominstancerequirements)
  .use(actionGetinstanceuefidata)
  .use(actionGetipamaddresshistory)
  .use(actionGetipamdiscoveredaccounts)
  .use(actionGetipamdiscoveredresourcecidrs)
  .use(actionGetipampoolallocations)
  .use(actionGetipampoolcidrs)
  .use(actionGetipamresourcecidrs)
  .use(actionGetlaunchtemplatedata)
  .use(actionGetmanagedprefixlistassociations)
  .use(actionGetmanagedprefixlistentries)
  .use(actionGetnetworkinsightsaccessscopeanalysisfindings)
  .use(actionGetnetworkinsightsaccessscopecontent)
  .use(actionGetpassworddata)
  .use(actionGetreservedinstancesexchangequote)
  .use(actionGetserialconsoleaccessstatus)
  .use(actionGetspotplacementscores)
  .use(actionGetsubnetcidrreservations)
  .use(actionGettransitgatewayattachmentpropagations)
  .use(actionGettransitgatewaymulticastdomainassociations)
  .use(actionGettransitgatewaypolicytableassociations)
  .use(actionGettransitgatewaypolicytableentries)
  .use(actionGettransitgatewayprefixlistreferences)
  .use(actionGettransitgatewayroutetableassociations)
  .use(actionGettransitgatewayroutetablepropagations)
  .use(actionGetverifiedaccessendpointpolicy)
  .use(actionGetverifiedaccessgrouppolicy)
  .use(actionGetvpnconnectiondevicesampleconfiguration)
  .use(actionGetvpnconnectiondevicetypes)
  .use(actionGetvpntunnelreplacementstatus)
  .use(actionImportclientvpnclientcertificaterevocationlist)
  .use(actionImportimage)
  .use(actionImportinstance)
  .use(actionImportkeypair)
  .use(actionImportsnapshot)
  .use(actionImportvolume)
  .use(actionListimagesinrecyclebin)
  .use(actionListsnapshotsinrecyclebin)
  .use(actionModifyaddressattribute)
  .use(actionModifyavailabilityzonegroup)
  .use(actionModifycapacityreservation)
  .use(actionModifycapacityreservationfleet)
  .use(actionModifyclientvpnendpoint)
  .use(actionModifydefaultcreditspecification)
  .use(actionModifyebsdefaultkmskeyid)
  .use(actionModifyfleet)
  .use(actionModifyfpgaimageattribute)
  .use(actionModifyhosts)
  .use(actionModifyidformat)
  .use(actionModifyidentityidformat)
  .use(actionModifyimageattribute)
  .use(actionModifyinstanceattribute)
  .use(actionModifyinstancecapacityreservationattributes)
  .use(actionModifyinstancecreditspecification)
  .use(actionModifyinstanceeventstarttime)
  .use(actionModifyinstanceeventwindow)
  .use(actionModifyinstancemaintenanceoptions)
  .use(actionModifyinstancemetadataoptions)
  .use(actionModifyinstanceplacement)
  .use(actionModifyipam)
  .use(actionModifyipampool)
  .use(actionModifyipamresourcecidr)
  .use(actionModifyipamresourcediscovery)
  .use(actionModifyipamscope)
  .use(actionModifylaunchtemplate)
  .use(actionModifylocalgatewayroute)
  .use(actionModifymanagedprefixlist)
  .use(actionModifynetworkinterfaceattribute)
  .use(actionModifyprivatednsnameoptions)
  .use(actionModifyreservedinstances)
  .use(actionModifysecuritygrouprules)
  .use(actionModifysnapshotattribute)
  .use(actionModifysnapshottier)
  .use(actionModifyspotfleetrequest)
  .use(actionModifysubnetattribute)
  .use(actionModifytrafficmirrorfilternetworkservices)
  .use(actionModifytrafficmirrorfilterrule)
  .use(actionModifytrafficmirrorsession)
  .use(actionModifytransitgateway)
  .use(actionModifytransitgatewayprefixlistreference)
  .use(actionModifytransitgatewayvpcattachment)
  .use(actionModifyverifiedaccessendpoint)
  .use(actionModifyverifiedaccessendpointpolicy)
  .use(actionModifyverifiedaccessgroup)
  .use(actionModifyverifiedaccessgrouppolicy)
  .use(actionModifyverifiedaccessinstance)
  .use(actionModifyverifiedaccessinstanceloggingconfiguration)
  .use(actionModifyverifiedaccesstrustprovider)
  .use(actionModifyvolume)
  .use(actionModifyvolumeattribute)
  .use(actionModifyvpcattribute)
  .use(actionModifyvpcendpoint)
  .use(actionModifyvpcendpointconnectionnotification)
  .use(actionModifyvpcendpointserviceconfiguration)
  .use(actionModifyvpcendpointservicepayerresponsibility)
  .use(actionModifyvpcendpointservicepermissions)
  .use(actionModifyvpcpeeringconnectionoptions)
  .use(actionModifyvpctenancy)
  .use(actionModifyvpnconnection)
  .use(actionModifyvpnconnectionoptions)
  .use(actionModifyvpntunnelcertificate)
  .use(actionModifyvpntunneloptions)
  .use(actionMonitorinstances)
  .use(actionMoveaddresstovpc)
  .use(actionMovebyoipcidrtoipam)
  .use(actionProvisionbyoipcidr)
  .use(actionProvisionipampoolcidr)
  .use(actionProvisionpublicipv4poolcidr)
  .use(actionPurchasehostreservation)
  .use(actionPurchasereservedinstancesoffering)
  .use(actionPurchasescheduledinstances)
  .use(actionRebootinstances)
  .use(actionRegisterimage)
  .use(actionRegisterinstanceeventnotificationattributes)
  .use(actionRegistertransitgatewaymulticastgroupmembers)
  .use(actionRegistertransitgatewaymulticastgroupsources)
  .use(actionRejecttransitgatewaymulticastdomainassociations)
  .use(actionRejecttransitgatewaypeeringattachment)
  .use(actionRejecttransitgatewayvpcattachment)
  .use(actionRejectvpcendpointconnections)
  .use(actionRejectvpcpeeringconnection)
  .use(actionReleaseaddress)
  .use(actionReleasehosts)
  .use(actionReleaseipampoolallocation)
  .use(actionReplaceiaminstanceprofileassociation)
  .use(actionReplacenetworkaclassociation)
  .use(actionReplacenetworkaclentry)
  .use(actionReplaceroute)
  .use(actionReplaceroutetableassociation)
  .use(actionReplacetransitgatewayroute)
  .use(actionReplacevpntunnel)
  .use(actionReportinstancestatus)
  .use(actionRequestspotfleet)
  .use(actionRequestspotinstances)
  .use(actionResetaddressattribute)
  .use(actionResetebsdefaultkmskeyid)
  .use(actionResetfpgaimageattribute)
  .use(actionResetimageattribute)
  .use(actionResetinstanceattribute)
  .use(actionResetnetworkinterfaceattribute)
  .use(actionResetsnapshotattribute)
  .use(actionRestoreaddresstoclassic)
  .use(actionRestoreimagefromrecyclebin)
  .use(actionRestoremanagedprefixlistversion)
  .use(actionRestoresnapshotfromrecyclebin)
  .use(actionRestoresnapshottier)
  .use(actionRevokeclientvpningress)
  .use(actionRevokesecuritygroupegress)
  .use(actionRevokesecuritygroupingress)
  .use(actionRuninstances)
  .use(actionRunscheduledinstances)
  .use(actionSearchlocalgatewayroutes)
  .use(actionSearchtransitgatewaymulticastgroups)
  .use(actionSearchtransitgatewayroutes)
  .use(actionSenddiagnosticinterrupt)
  .use(actionStartinstances)
  .use(actionStartnetworkinsightsaccessscopeanalysis)
  .use(actionStartnetworkinsightsanalysis)
  .use(actionStartvpcendpointserviceprivatednsverification)
  .use(actionStopinstances)
  .use(actionTerminateclientvpnconnections)
  .use(actionTerminateinstances)
  .use(actionUnassignipv6addresses)
  .use(actionUnassignprivateipaddresses)
  .use(actionUnassignprivatenatgatewayaddress)
  .use(actionUnmonitorinstances)
  .use(actionUpdatesecuritygroupruledescriptionsegress)
  .use(actionUpdatesecuritygroupruledescriptionsingress)
  .use(actionWithdrawbyoipcidr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
