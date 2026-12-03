import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  CloudWatchLogGroupArnSchema,
  CloudWatchLogOptionsSpecificationSchema,
  IKEVersionsRequestListSchema,
  IKEVersionsRequestListValueSchema,
  IntegerSchema,
  Phase1DHGroupNumbersRequestListSchema,
  Phase1DHGroupNumbersRequestListValueSchema,
  Phase1EncryptionAlgorithmsRequestListSchema,
  Phase1EncryptionAlgorithmsRequestListValueSchema,
  Phase1IntegrityAlgorithmsRequestListSchema,
  Phase1IntegrityAlgorithmsRequestListValueSchema,
  Phase2DHGroupNumbersRequestListSchema,
  Phase2DHGroupNumbersRequestListValueSchema,
  Phase2EncryptionAlgorithmsRequestListSchema,
  Phase2EncryptionAlgorithmsRequestListValueSchema,
  Phase2IntegrityAlgorithmsRequestListSchema,
  Phase2IntegrityAlgorithmsRequestListValueSchema,
  StringSchema,
  VpnTunnelLogOptionsSpecificationSchema,
} from '../../components/schemas'
import { ActionModifyvpntunneloptionsModel } from './model'

export const actionModifyvpntunneloptions = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CloudWatchLogGroupArn: CloudWatchLogGroupArnSchema,
    CloudWatchLogOptionsSpecification: CloudWatchLogOptionsSpecificationSchema,
    IKEVersionsRequestList: IKEVersionsRequestListSchema,
    IKEVersionsRequestListValue: IKEVersionsRequestListValueSchema,
    Integer: IntegerSchema,
    Phase1DHGroupNumbersRequestList: Phase1DHGroupNumbersRequestListSchema,
    Phase1DHGroupNumbersRequestListValue: Phase1DHGroupNumbersRequestListValueSchema,
    Phase1EncryptionAlgorithmsRequestList: Phase1EncryptionAlgorithmsRequestListSchema,
    Phase1EncryptionAlgorithmsRequestListValue: Phase1EncryptionAlgorithmsRequestListValueSchema,
    Phase1IntegrityAlgorithmsRequestList: Phase1IntegrityAlgorithmsRequestListSchema,
    Phase1IntegrityAlgorithmsRequestListValue: Phase1IntegrityAlgorithmsRequestListValueSchema,
    Phase2DHGroupNumbersRequestList: Phase2DHGroupNumbersRequestListSchema,
    Phase2DHGroupNumbersRequestListValue: Phase2DHGroupNumbersRequestListValueSchema,
    Phase2EncryptionAlgorithmsRequestList: Phase2EncryptionAlgorithmsRequestListSchema,
    Phase2EncryptionAlgorithmsRequestListValue: Phase2EncryptionAlgorithmsRequestListValueSchema,
    Phase2IntegrityAlgorithmsRequestList: Phase2IntegrityAlgorithmsRequestListSchema,
    Phase2IntegrityAlgorithmsRequestListValue: Phase2IntegrityAlgorithmsRequestListValueSchema,
    String: StringSchema,
    VpnTunnelLogOptionsSpecification: VpnTunnelLogOptionsSpecificationSchema,
  })
  .get('/#Action=ModifyVpnTunnelOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpntunneloptionsModel.GET_ModifyVpnTunnelOptionsQuery,
    headers: ActionModifyvpntunneloptionsModel.GET_ModifyVpnTunnelOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html">Site-to-Site VPN tunnel options for your Site-to-Site VPN connection</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
      operationId: 'GET_ModifyVpnTunnelOptions',
    },
  })
  .post('/#Action=ModifyVpnTunnelOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpntunneloptionsModel.POST_ModifyVpnTunnelOptionsQuery,
    headers: ActionModifyvpntunneloptionsModel.POST_ModifyVpnTunnelOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html">Site-to-Site VPN tunnel options for your Site-to-Site VPN connection</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
      operationId: 'POST_ModifyVpnTunnelOptions',
    },
  })
