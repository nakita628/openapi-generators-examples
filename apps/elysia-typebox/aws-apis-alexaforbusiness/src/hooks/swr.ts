import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAlexaForBusinessApproveSkillKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ApproveSkill'] as const
}

export function getXAmzTargetAlexaForBusinessAssociateContactWithAddressBookKey() {
  return ['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook'] as const
}

export function getXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile'] as const
}

export function getXAmzTargetAlexaForBusinessAssociateDeviceWithRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom'] as const
}

export function getXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom'] as const
}

export function getXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup'] as const
}

export function getXAmzTargetAlexaForBusinessAssociateSkillWithUsersKey() {
  return ['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers'] as const
}

export function getXAmzTargetAlexaForBusinessCreateAddressBookKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateAddressBook'] as const
}

export function getXAmzTargetAlexaForBusinessCreateBusinessReportScheduleKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule'] as const
}

export function getXAmzTargetAlexaForBusinessCreateConferenceProviderKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider'] as const
}

export function getXAmzTargetAlexaForBusinessCreateContactKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateContact'] as const
}

export function getXAmzTargetAlexaForBusinessCreateGatewayGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup'] as const
}

export function getXAmzTargetAlexaForBusinessCreateNetworkProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile'] as const
}

export function getXAmzTargetAlexaForBusinessCreateProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateProfile'] as const
}

export function getXAmzTargetAlexaForBusinessCreateRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateRoom'] as const
}

export function getXAmzTargetAlexaForBusinessCreateSkillGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup'] as const
}

export function getXAmzTargetAlexaForBusinessCreateUserKey() {
  return ['#X-Amz-Target=AlexaForBusiness.CreateUser'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteAddressBookKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteConferenceProviderKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteContactKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteContact'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteDeviceKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteDevice'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteDeviceUsageDataKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteGatewayGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteNetworkProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteProfile'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteRoom'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteRoomSkillParameterKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteSkillAuthorizationKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteSkillGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup'] as const
}

export function getXAmzTargetAlexaForBusinessDeleteUserKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DeleteUser'] as const
}

export function getXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook'] as const
}

export function getXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom'] as const
}

export function getXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup'] as const
}

export function getXAmzTargetAlexaForBusinessDisassociateSkillFromUsersKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers'] as const
}

export function getXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom'] as const
}

export function getXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances'] as const
}

export function getXAmzTargetAlexaForBusinessGetAddressBookKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetAddressBook'] as const
}

export function getXAmzTargetAlexaForBusinessGetConferencePreferenceKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetConferencePreference'] as const
}

export function getXAmzTargetAlexaForBusinessGetConferenceProviderKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider'] as const
}

export function getXAmzTargetAlexaForBusinessGetContactKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetContact'] as const
}

export function getXAmzTargetAlexaForBusinessGetDeviceKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetDevice'] as const
}

export function getXAmzTargetAlexaForBusinessGetGatewayKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetGateway'] as const
}

export function getXAmzTargetAlexaForBusinessGetGatewayGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup'] as const
}

export function getXAmzTargetAlexaForBusinessGetInvitationConfigurationKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration'] as const
}

export function getXAmzTargetAlexaForBusinessGetNetworkProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile'] as const
}

export function getXAmzTargetAlexaForBusinessGetProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetProfile'] as const
}

export function getXAmzTargetAlexaForBusinessGetRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetRoom'] as const
}

export function getXAmzTargetAlexaForBusinessGetRoomSkillParameterKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter'] as const
}

export function getXAmzTargetAlexaForBusinessGetSkillGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.GetSkillGroup'] as const
}

export function getXAmzTargetAlexaForBusinessListBusinessReportSchedulesKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules'] as const
}

export function getXAmzTargetAlexaForBusinessListConferenceProvidersKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders'] as const
}

export function getXAmzTargetAlexaForBusinessListDeviceEventsKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents'] as const
}

export function getXAmzTargetAlexaForBusinessListGatewayGroupsKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups'] as const
}

export function getXAmzTargetAlexaForBusinessListGatewaysKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListGateways'] as const
}

export function getXAmzTargetAlexaForBusinessListSkillsKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListSkills'] as const
}

export function getXAmzTargetAlexaForBusinessListSkillsStoreCategoriesKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories'] as const
}

export function getXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory'] as const
}

export function getXAmzTargetAlexaForBusinessListSmartHomeAppliancesKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances'] as const
}

export function getXAmzTargetAlexaForBusinessListTagsKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ListTags'] as const
}

export function getXAmzTargetAlexaForBusinessPutConferencePreferenceKey() {
  return ['#X-Amz-Target=AlexaForBusiness.PutConferencePreference'] as const
}

export function getXAmzTargetAlexaForBusinessPutInvitationConfigurationKey() {
  return ['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration'] as const
}

export function getXAmzTargetAlexaForBusinessPutRoomSkillParameterKey() {
  return ['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter'] as const
}

export function getXAmzTargetAlexaForBusinessPutSkillAuthorizationKey() {
  return ['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization'] as const
}

export function getXAmzTargetAlexaForBusinessRegisterAVSDeviceKey() {
  return ['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice'] as const
}

export function getXAmzTargetAlexaForBusinessRejectSkillKey() {
  return ['#X-Amz-Target=AlexaForBusiness.RejectSkill'] as const
}

export function getXAmzTargetAlexaForBusinessResolveRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.ResolveRoom'] as const
}

export function getXAmzTargetAlexaForBusinessRevokeInvitationKey() {
  return ['#X-Amz-Target=AlexaForBusiness.RevokeInvitation'] as const
}

export function getXAmzTargetAlexaForBusinessSearchAddressBooksKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks'] as const
}

export function getXAmzTargetAlexaForBusinessSearchContactsKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SearchContacts'] as const
}

export function getXAmzTargetAlexaForBusinessSearchDevicesKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SearchDevices'] as const
}

export function getXAmzTargetAlexaForBusinessSearchNetworkProfilesKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles'] as const
}

export function getXAmzTargetAlexaForBusinessSearchProfilesKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SearchProfiles'] as const
}

export function getXAmzTargetAlexaForBusinessSearchRoomsKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SearchRooms'] as const
}

export function getXAmzTargetAlexaForBusinessSearchSkillGroupsKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups'] as const
}

export function getXAmzTargetAlexaForBusinessSearchUsersKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SearchUsers'] as const
}

export function getXAmzTargetAlexaForBusinessSendAnnouncementKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SendAnnouncement'] as const
}

export function getXAmzTargetAlexaForBusinessSendInvitationKey() {
  return ['#X-Amz-Target=AlexaForBusiness.SendInvitation'] as const
}

export function getXAmzTargetAlexaForBusinessStartDeviceSyncKey() {
  return ['#X-Amz-Target=AlexaForBusiness.StartDeviceSync'] as const
}

export function getXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryKey() {
  return ['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery'] as const
}

export function getXAmzTargetAlexaForBusinessTagResourceKey() {
  return ['#X-Amz-Target=AlexaForBusiness.TagResource'] as const
}

export function getXAmzTargetAlexaForBusinessUntagResourceKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UntagResource'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateAddressBookKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateConferenceProviderKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateContactKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateContact'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateDeviceKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateDevice'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateGatewayKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateGateway'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateGatewayGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateNetworkProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateProfileKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateProfile'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateRoomKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateRoom'] as const
}

export function getXAmzTargetAlexaForBusinessUpdateSkillGroupKey() {
  return ['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup'] as const
}

export function getPostXAmzTargetAlexaForBusinessApproveSkillKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ApproveSkill',
    '/#X-Amz-Target=AlexaForBusiness.ApproveSkill',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessApproveSkill<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessApproveSkillKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ApproveSkill'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessAssociateContactWithAddressBookKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessAssociateContactWithAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessAssociateContactWithAddressBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessAssociateDeviceWithRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom',
    '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessAssociateDeviceWithRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessAssociateDeviceWithRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
    '/#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillWithUsersKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers',
    '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessAssociateSkillWithUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessAssociateSkillWithUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateAddressBookKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.CreateAddressBook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateAddressBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.CreateAddressBook'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateBusinessReportScheduleKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
    '/#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateBusinessReportSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateBusinessReportScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateConferenceProviderKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
    '/#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateConferenceProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateConferenceProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateContactKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateContact',
    '/#X-Amz-Target=AlexaForBusiness.CreateContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateContact'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateGatewayGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup',
    '/#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateGatewayGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateGatewayGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateNetworkProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateNetworkProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateProfile',
    '/#X-Amz-Target=AlexaForBusiness.CreateProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateRoom',
    '/#X-Amz-Target=AlexaForBusiness.CreateRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateRoom'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateSkillGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateSkillGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.CreateSkillGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessCreateUserKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateUser',
    '/#X-Amz-Target=AlexaForBusiness.CreateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessCreateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteAddressBookKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.DeleteAddressBook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteAddressBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteAddressBook'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
    '/#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteBusinessReportSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteConferenceProviderKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
    '/#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteConferenceProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteConferenceProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteContactKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteContact',
    '/#X-Amz-Target=AlexaForBusiness.DeleteContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteContact'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteDeviceKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteDevice',
    '/#X-Amz-Target=AlexaForBusiness.DeleteDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteDevice'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteDeviceUsageDataKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData',
    '/#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteDeviceUsageData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteDeviceUsageDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteGatewayGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
    '/#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteGatewayGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteGatewayGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteNetworkProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteNetworkProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteProfile',
    '/#X-Amz-Target=AlexaForBusiness.DeleteProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteRoom',
    '/#X-Amz-Target=AlexaForBusiness.DeleteRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteRoom'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteRoomSkillParameterKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter',
    '/#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteRoomSkillParameter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteRoomSkillParameterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteSkillAuthorizationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
    '/#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteSkillAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteSkillAuthorizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteSkillGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteSkillGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDeleteUserKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteUser',
    '/#X-Amz-Target=AlexaForBusiness.DeleteUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDeleteUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDisassociateContactFromAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDisassociateDeviceFromRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillFromUsersKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDisassociateSkillFromUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDisassociateSkillFromUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances',
    '/#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessForgetSmartHomeAppliances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetAddressBookKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.GetAddressBook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetAddressBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetAddressBook'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetConferencePreferenceKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
    '/#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetConferencePreference<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetConferencePreferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.GetConferencePreference'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetConferenceProviderKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
    '/#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetConferenceProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetConferenceProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.GetConferenceProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetContactKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetContact',
    '/#X-Amz-Target=AlexaForBusiness.GetContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetContact'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetDeviceKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetDevice',
    '/#X-Amz-Target=AlexaForBusiness.GetDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetDevice'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetGatewayKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetGateway',
    '/#X-Amz-Target=AlexaForBusiness.GetGateway',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetGatewayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetGateway'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetGatewayGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
    '/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetGatewayGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetGatewayGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetInvitationConfigurationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
    '/#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetInvitationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetInvitationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetNetworkProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetNetworkProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.GetNetworkProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetProfile',
    '/#X-Amz-Target=AlexaForBusiness.GetProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetRoom',
    '/#X-Amz-Target=AlexaForBusiness.GetRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetRoom<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetRoom'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetRoomSkillParameterKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter',
    '/#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetRoomSkillParameter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetRoomSkillParameterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessGetSkillGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.GetSkillGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessGetSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessGetSkillGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetSkillGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListBusinessReportSchedulesKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
    '/#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListBusinessReportSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListBusinessReportSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListConferenceProvidersKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
    '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListConferenceProviders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListConferenceProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.ListConferenceProviders'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListDeviceEventsKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListDeviceEvents',
    '/#X-Amz-Target=AlexaForBusiness.ListDeviceEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListDeviceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListDeviceEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.ListDeviceEvents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListGatewayGroupsKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
    '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListGatewayGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListGatewayGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.ListGatewayGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListGatewaysKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListGateways',
    '/#X-Amz-Target=AlexaForBusiness.ListGateways',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListGateways<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListGatewaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ListGateways'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListSkillsKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListSkills',
    '/#X-Amz-Target=AlexaForBusiness.ListSkills',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListSkills<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListSkillsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ListSkills'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListSkillsStoreCategoriesKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
    '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListSkillsStoreCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListSkillsStoreCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
    '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListSmartHomeAppliancesKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
    '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListSmartHomeAppliances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListSmartHomeAppliancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessListTagsKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListTags',
    '/#X-Amz-Target=AlexaForBusiness.ListTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessListTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessListTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ListTags'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessPutConferencePreferenceKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
    '/#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessPutConferencePreference<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessPutConferencePreferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.PutConferencePreference'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessPutInvitationConfigurationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration',
    '/#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessPutInvitationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessPutInvitationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessPutRoomSkillParameterKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
    '/#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessPutRoomSkillParameter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessPutRoomSkillParameterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessPutSkillAuthorizationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
    '/#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessPutSkillAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessPutSkillAuthorizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessRegisterAVSDeviceKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
    '/#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessRegisterAVSDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessRegisterAVSDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessRejectSkillKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.RejectSkill',
    '/#X-Amz-Target=AlexaForBusiness.RejectSkill',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessRejectSkill<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessRejectSkillKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.RejectSkill'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessResolveRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ResolveRoom',
    '/#X-Amz-Target=AlexaForBusiness.ResolveRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessResolveRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessResolveRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ResolveRoom'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessRevokeInvitationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.RevokeInvitation',
    '/#X-Amz-Target=AlexaForBusiness.RevokeInvitation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessRevokeInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessRevokeInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.RevokeInvitation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSearchAddressBooksKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
    '/#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSearchAddressBooks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSearchAddressBooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.SearchAddressBooks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSearchContactsKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchContacts',
    '/#X-Amz-Target=AlexaForBusiness.SearchContacts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSearchContacts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSearchContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchContacts'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSearchDevicesKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchDevices',
    '/#X-Amz-Target=AlexaForBusiness.SearchDevices',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSearchDevices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSearchDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchDevices'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSearchNetworkProfilesKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
    '/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSearchNetworkProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSearchNetworkProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSearchProfilesKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchProfiles',
    '/#X-Amz-Target=AlexaForBusiness.SearchProfiles',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSearchProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSearchProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchProfiles'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSearchRoomsKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchRooms',
    '/#X-Amz-Target=AlexaForBusiness.SearchRooms',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSearchRooms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSearchRoomsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchRooms'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSearchSkillGroupsKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchSkillGroups',
    '/#X-Amz-Target=AlexaForBusiness.SearchSkillGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSearchSkillGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSearchSkillGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.SearchSkillGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSearchUsersKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchUsers',
    '/#X-Amz-Target=AlexaForBusiness.SearchUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSearchUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSearchUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchUsers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSendAnnouncementKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SendAnnouncement',
    '/#X-Amz-Target=AlexaForBusiness.SendAnnouncement',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSendAnnouncement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSendAnnouncementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.SendAnnouncement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessSendInvitationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SendInvitation',
    '/#X-Amz-Target=AlexaForBusiness.SendInvitation',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessSendInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessSendInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SendInvitation'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessStartDeviceSyncKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.StartDeviceSync',
    '/#X-Amz-Target=AlexaForBusiness.StartDeviceSync',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessStartDeviceSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessStartDeviceSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.StartDeviceSync'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
    '/#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscovery<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessTagResourceKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.TagResource',
    '/#X-Amz-Target=AlexaForBusiness.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.TagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUntagResourceKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UntagResource',
    '/#X-Amz-Target=AlexaForBusiness.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UntagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateAddressBookKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateAddressBookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.UpdateAddressBook'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule',
    '/#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateBusinessReportSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateConferenceProviderKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
    '/#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateConferenceProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateConferenceProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateContactKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateContact',
    '/#X-Amz-Target=AlexaForBusiness.UpdateContact',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateContactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateContact'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateDeviceKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateDevice',
    '/#X-Amz-Target=AlexaForBusiness.UpdateDevice',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateDevice'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateGatewayKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateGateway',
    '/#X-Amz-Target=AlexaForBusiness.UpdateGateway',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateGatewayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateGateway'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateGatewayGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
    '/#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateGatewayGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateGatewayGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateNetworkProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateNetworkProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateProfileKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateProfile',
    '/#X-Amz-Target=AlexaForBusiness.UpdateProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateRoomKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateRoom',
    '/#X-Amz-Target=AlexaForBusiness.UpdateRoom',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateRoomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateRoom'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAlexaForBusinessUpdateSkillGroupKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAlexaForBusinessUpdateSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAlexaForBusinessUpdateSkillGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
