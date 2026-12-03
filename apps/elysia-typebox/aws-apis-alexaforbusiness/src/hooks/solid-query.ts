import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAlexaForBusinessApproveSkillMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ApproveSkill',
    '/#X-Amz-Target=AlexaForBusiness.ApproveSkill',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessApproveSkillMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessApproveSkillMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ApproveSkill'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessApproveSkill<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ApproveSkill']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessApproveSkillMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessAssociateContactWithAddressBookMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessAssociateContactWithAddressBookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessAssociateContactWithAddressBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessAssociateContactWithAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessAssociateContactWithAddressBookMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessAssociateDeviceWithRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom',
    '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessAssociateDeviceWithRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessAssociateDeviceWithRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessAssociateDeviceWithRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessAssociateDeviceWithRoomMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
    '/#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillWithUsersMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers',
    '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessAssociateSkillWithUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessAssociateSkillWithUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessAssociateSkillWithUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessAssociateSkillWithUsersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateAddressBookMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.CreateAddressBook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateAddressBookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateAddressBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateAddressBook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateAddressBook']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessCreateAddressBookMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateBusinessReportScheduleMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
    '/#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateBusinessReportScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateBusinessReportScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateBusinessReportSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessCreateBusinessReportScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateConferenceProviderMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
    '/#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateConferenceProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateConferenceProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateConferenceProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateConferenceProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessCreateConferenceProviderMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateContactMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateContact',
    '/#X-Amz-Target=AlexaForBusiness.CreateContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateContact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessCreateContactMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateGatewayGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup',
    '/#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateGatewayGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateGatewayGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateGatewayGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateGatewayGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessCreateGatewayGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateNetworkProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateNetworkProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateNetworkProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessCreateNetworkProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateProfile',
    '/#X-Amz-Target=AlexaForBusiness.CreateProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessCreateProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateRoom',
    '/#X-Amz-Target=AlexaForBusiness.CreateRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateRoom'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessCreateRoomMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateSkillGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateSkillGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateSkillGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateSkillGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessCreateSkillGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessCreateUserMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.CreateUser',
    '/#X-Amz-Target=AlexaForBusiness.CreateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessCreateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.CreateUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.CreateUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessCreateUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteAddressBookMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.DeleteAddressBook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteAddressBookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteAddressBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteAddressBook']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteAddressBookMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
    '/#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteBusinessReportSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDeleteBusinessReportScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteConferenceProviderMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
    '/#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteConferenceProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteConferenceProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteConferenceProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteConferenceProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDeleteConferenceProviderMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteContactMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteContact',
    '/#X-Amz-Target=AlexaForBusiness.DeleteContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteContact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteContactMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteDeviceMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteDevice',
    '/#X-Amz-Target=AlexaForBusiness.DeleteDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteDevice'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteDeviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteDeviceUsageDataMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData',
    '/#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteDeviceUsageDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteDeviceUsageDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteDeviceUsageData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteDeviceUsageData']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteDeviceUsageDataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteGatewayGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
    '/#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteGatewayGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteGatewayGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteGatewayGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteGatewayGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteNetworkProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteNetworkProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteNetworkProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteNetworkProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteProfile',
    '/#X-Amz-Target=AlexaForBusiness.DeleteProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteRoom',
    '/#X-Amz-Target=AlexaForBusiness.DeleteRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteRoom'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteRoomMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteRoomSkillParameterMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter',
    '/#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteRoomSkillParameterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteRoomSkillParameterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteRoomSkillParameter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDeleteRoomSkillParameterMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteSkillAuthorizationMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
    '/#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteSkillAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteSkillAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteSkillAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDeleteSkillAuthorizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteSkillGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteSkillGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteSkillGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteSkillGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDeleteUserMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DeleteUser',
    '/#X-Amz-Target=AlexaForBusiness.DeleteUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.DeleteUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DeleteUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessDeleteUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDisassociateContactFromAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDisassociateContactFromAddressBookMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDisassociateDeviceFromRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateDeviceFromRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDisassociateDeviceFromRoomMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillFromUsersMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillFromUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDisassociateSkillFromUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDisassociateSkillFromUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDisassociateSkillFromUsersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
    '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoom<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances',
    '/#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessForgetSmartHomeAppliances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetAddressBookMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.GetAddressBook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetAddressBookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetAddressBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetAddressBook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetAddressBook']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetAddressBookMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetConferencePreferenceMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
    '/#X-Amz-Target=AlexaForBusiness.GetConferencePreference',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetConferencePreferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetConferencePreferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.GetConferencePreference'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetConferencePreference<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferencePreference']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessGetConferencePreferenceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetConferenceProviderMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
    '/#X-Amz-Target=AlexaForBusiness.GetConferenceProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetConferenceProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetConferenceProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.GetConferenceProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetConferenceProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetConferenceProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetConferenceProviderMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetContactMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetContact',
    '/#X-Amz-Target=AlexaForBusiness.GetContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetContact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetContactMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetDeviceMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetDevice',
    '/#X-Amz-Target=AlexaForBusiness.GetDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetDevice'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetDeviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetGatewayMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetGateway',
    '/#X-Amz-Target=AlexaForBusiness.GetGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetGateway'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGateway']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetGatewayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetGatewayGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
    '/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetGatewayGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetGatewayGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetGatewayGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetGatewayGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetGatewayGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetInvitationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
    '/#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetInvitationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetInvitationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetInvitationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessGetInvitationConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetNetworkProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.GetNetworkProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetNetworkProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetNetworkProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetNetworkProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetNetworkProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetProfile',
    '/#X-Amz-Target=AlexaForBusiness.GetProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetRoom',
    '/#X-Amz-Target=AlexaForBusiness.GetRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetRoomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetRoom'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetRoom<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetRoomMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetRoomSkillParameterMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter',
    '/#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetRoomSkillParameterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetRoomSkillParameterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetRoomSkillParameter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetRoomSkillParameterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessGetSkillGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.GetSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.GetSkillGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessGetSkillGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessGetSkillGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.GetSkillGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessGetSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.GetSkillGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessGetSkillGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListBusinessReportSchedulesMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
    '/#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListBusinessReportSchedulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListBusinessReportSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListBusinessReportSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessListBusinessReportSchedulesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListConferenceProvidersMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
    '/#X-Amz-Target=AlexaForBusiness.ListConferenceProviders',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListConferenceProvidersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListConferenceProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.ListConferenceProviders'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListConferenceProviders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListConferenceProviders']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessListConferenceProvidersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListDeviceEventsMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListDeviceEvents',
    '/#X-Amz-Target=AlexaForBusiness.ListDeviceEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListDeviceEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListDeviceEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListDeviceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListDeviceEvents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessListDeviceEventsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListGatewayGroupsMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
    '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListGatewayGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListGatewayGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListGatewayGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGatewayGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessListGatewayGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListGatewaysMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListGateways',
    '/#X-Amz-Target=AlexaForBusiness.ListGateways',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListGatewaysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ListGateways'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListGateways<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListGateways']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessListGatewaysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListSkillsMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListSkills',
    '/#X-Amz-Target=AlexaForBusiness.ListSkills',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListSkillsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListSkillsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ListSkills'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListSkills<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkills']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessListSkillsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListSkillsStoreCategoriesMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
    '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListSkillsStoreCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListSkillsStoreCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListSkillsStoreCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessListSkillsStoreCategoriesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
    '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListSmartHomeAppliancesMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
    '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListSmartHomeAppliancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListSmartHomeAppliancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListSmartHomeAppliances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessListSmartHomeAppliancesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessListTagsMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ListTags',
    '/#X-Amz-Target=AlexaForBusiness.ListTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessListTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessListTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ListTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessListTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ListTags']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessListTagsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessPutConferencePreferenceMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
    '/#X-Amz-Target=AlexaForBusiness.PutConferencePreference',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessPutConferencePreferenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessPutConferencePreferenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.PutConferencePreference'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessPutConferencePreference<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutConferencePreference']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessPutConferencePreferenceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessPutInvitationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration',
    '/#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessPutInvitationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessPutInvitationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessPutInvitationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessPutInvitationConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessPutRoomSkillParameterMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
    '/#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessPutRoomSkillParameterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessPutRoomSkillParameterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessPutRoomSkillParameter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessPutRoomSkillParameterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessPutSkillAuthorizationMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
    '/#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessPutSkillAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessPutSkillAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessPutSkillAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessPutSkillAuthorizationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessRegisterAVSDeviceMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
    '/#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessRegisterAVSDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessRegisterAVSDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessRegisterAVSDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessRegisterAVSDeviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessRejectSkillMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.RejectSkill',
    '/#X-Amz-Target=AlexaForBusiness.RejectSkill',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessRejectSkillMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessRejectSkillMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.RejectSkill'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessRejectSkill<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RejectSkill']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessRejectSkillMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessResolveRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.ResolveRoom',
    '/#X-Amz-Target=AlexaForBusiness.ResolveRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessResolveRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessResolveRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.ResolveRoom'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessResolveRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.ResolveRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessResolveRoomMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessRevokeInvitationMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.RevokeInvitation',
    '/#X-Amz-Target=AlexaForBusiness.RevokeInvitation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessRevokeInvitationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessRevokeInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.RevokeInvitation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessRevokeInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.RevokeInvitation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessRevokeInvitationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSearchAddressBooksMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
    '/#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSearchAddressBooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSearchAddressBooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.SearchAddressBooks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSearchAddressBooks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchAddressBooks']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSearchAddressBooksMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSearchContactsMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchContacts',
    '/#X-Amz-Target=AlexaForBusiness.SearchContacts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSearchContactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSearchContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchContacts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSearchContacts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchContacts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSearchContactsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSearchDevicesMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchDevices',
    '/#X-Amz-Target=AlexaForBusiness.SearchDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSearchDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSearchDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchDevices'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSearchDevices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchDevices']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSearchDevicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSearchNetworkProfilesMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
    '/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSearchNetworkProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSearchNetworkProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSearchNetworkProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSearchNetworkProfilesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSearchProfilesMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchProfiles',
    '/#X-Amz-Target=AlexaForBusiness.SearchProfiles',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSearchProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSearchProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchProfiles'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSearchProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchProfiles']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSearchProfilesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSearchRoomsMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchRooms',
    '/#X-Amz-Target=AlexaForBusiness.SearchRooms',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSearchRoomsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSearchRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchRooms'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSearchRooms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchRooms']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSearchRoomsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSearchSkillGroupsMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchSkillGroups',
    '/#X-Amz-Target=AlexaForBusiness.SearchSkillGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSearchSkillGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSearchSkillGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSearchSkillGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchSkillGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSearchSkillGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSearchUsersMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SearchUsers',
    '/#X-Amz-Target=AlexaForBusiness.SearchUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSearchUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSearchUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SearchUsers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSearchUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SearchUsers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSearchUsersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSendAnnouncementMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SendAnnouncement',
    '/#X-Amz-Target=AlexaForBusiness.SendAnnouncement',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSendAnnouncementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSendAnnouncementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SendAnnouncement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSendAnnouncement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SendAnnouncement']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSendAnnouncementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessSendInvitationMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.SendInvitation',
    '/#X-Amz-Target=AlexaForBusiness.SendInvitation',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessSendInvitationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessSendInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.SendInvitation'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessSendInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.SendInvitation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessSendInvitationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessStartDeviceSyncMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.StartDeviceSync',
    '/#X-Amz-Target=AlexaForBusiness.StartDeviceSync',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessStartDeviceSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessStartDeviceSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.StartDeviceSync'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessStartDeviceSync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.StartDeviceSync']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessStartDeviceSyncMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
    '/#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscovery<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.StartSmartHomeApplianceDiscovery']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.TagResource',
    '/#X-Amz-Target=AlexaForBusiness.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessTagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UntagResource',
    '/#X-Amz-Target=AlexaForBusiness.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateAddressBookMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
    '/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateAddressBookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateAddressBookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateAddressBook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateAddressBook']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateAddressBookMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule',
    '/#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateBusinessReportSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessUpdateBusinessReportScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateConferenceProviderMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
    '/#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateConferenceProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateConferenceProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateConferenceProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateConferenceProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAlexaForBusinessUpdateConferenceProviderMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateContactMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateContact',
    '/#X-Amz-Target=AlexaForBusiness.UpdateContact',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateContactMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateContact'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateContact<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateContact']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateContactMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateDeviceMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateDevice',
    '/#X-Amz-Target=AlexaForBusiness.UpdateDevice',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateDevice'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateDevice']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateDeviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateGatewayMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateGateway',
    '/#X-Amz-Target=AlexaForBusiness.UpdateGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateGateway'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGateway']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateGatewayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateGatewayGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
    '/#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateGatewayGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateGatewayGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateGatewayGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateGatewayGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateNetworkProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
    '/#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateNetworkProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateNetworkProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateNetworkProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateNetworkProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateProfileMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateProfile',
    '/#X-Amz-Target=AlexaForBusiness.UpdateProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateRoomMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateRoom',
    '/#X-Amz-Target=AlexaForBusiness.UpdateRoom',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateRoomMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateRoom'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateRoom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateRoom']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateRoomMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAlexaForBusinessUpdateSkillGroupMutationKey() {
  return [
    '#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
    '/#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAlexaForBusinessUpdateSkillGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAlexaForBusinessUpdateSkillGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAlexaForBusinessUpdateSkillGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAlexaForBusinessUpdateSkillGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
