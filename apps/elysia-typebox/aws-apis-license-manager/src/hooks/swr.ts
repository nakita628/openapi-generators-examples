import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSLicenseManagerAcceptGrantKey() {
  return ['#X-Amz-Target=AWSLicenseManager.AcceptGrant'] as const
}

export function getXAmzTargetAWSLicenseManagerCheckInLicenseKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CheckInLicense'] as const
}

export function getXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense'] as const
}

export function getXAmzTargetAWSLicenseManagerCheckoutLicenseKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CheckoutLicense'] as const
}

export function getXAmzTargetAWSLicenseManagerCreateGrantKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CreateGrant'] as const
}

export function getXAmzTargetAWSLicenseManagerCreateGrantVersionKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion'] as const
}

export function getXAmzTargetAWSLicenseManagerCreateLicenseKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CreateLicense'] as const
}

export function getXAmzTargetAWSLicenseManagerCreateLicenseConfigurationKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration'] as const
}

export function getXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource'] as const
}

export function getXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator'] as const
}

export function getXAmzTargetAWSLicenseManagerCreateLicenseVersionKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion'] as const
}

export function getXAmzTargetAWSLicenseManagerCreateTokenKey() {
  return ['#X-Amz-Target=AWSLicenseManager.CreateToken'] as const
}

export function getXAmzTargetAWSLicenseManagerDeleteGrantKey() {
  return ['#X-Amz-Target=AWSLicenseManager.DeleteGrant'] as const
}

export function getXAmzTargetAWSLicenseManagerDeleteLicenseKey() {
  return ['#X-Amz-Target=AWSLicenseManager.DeleteLicense'] as const
}

export function getXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationKey() {
  return ['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration'] as const
}

export function getXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorKey() {
  return ['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator'] as const
}

export function getXAmzTargetAWSLicenseManagerDeleteTokenKey() {
  return ['#X-Amz-Target=AWSLicenseManager.DeleteToken'] as const
}

export function getXAmzTargetAWSLicenseManagerExtendLicenseConsumptionKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption'] as const
}

export function getXAmzTargetAWSLicenseManagerGetAccessTokenKey() {
  return ['#X-Amz-Target=AWSLicenseManager.GetAccessToken'] as const
}

export function getXAmzTargetAWSLicenseManagerGetGrantKey() {
  return ['#X-Amz-Target=AWSLicenseManager.GetGrant'] as const
}

export function getXAmzTargetAWSLicenseManagerGetLicenseKey() {
  return ['#X-Amz-Target=AWSLicenseManager.GetLicense'] as const
}

export function getXAmzTargetAWSLicenseManagerGetLicenseConfigurationKey() {
  return ['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration'] as const
}

export function getXAmzTargetAWSLicenseManagerGetLicenseConversionTaskKey() {
  return ['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask'] as const
}

export function getXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorKey() {
  return ['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator'] as const
}

export function getXAmzTargetAWSLicenseManagerGetLicenseUsageKey() {
  return ['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage'] as const
}

export function getXAmzTargetAWSLicenseManagerGetServiceSettingsKey() {
  return ['#X-Amz-Target=AWSLicenseManager.GetServiceSettings'] as const
}

export function getXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration'] as const
}

export function getXAmzTargetAWSLicenseManagerListDistributedGrantsKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants'] as const
}

export function getXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations'] as const
}

export function getXAmzTargetAWSLicenseManagerListLicenseConfigurationsKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations'] as const
}

export function getXAmzTargetAWSLicenseManagerListLicenseConversionTasksKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks'] as const
}

export function getXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators'] as const
}

export function getXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource'] as const
}

export function getXAmzTargetAWSLicenseManagerListLicenseVersionsKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions'] as const
}

export function getXAmzTargetAWSLicenseManagerListLicensesKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListLicenses'] as const
}

export function getXAmzTargetAWSLicenseManagerListReceivedGrantsKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants'] as const
}

export function getXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization'] as const
}

export function getXAmzTargetAWSLicenseManagerListReceivedLicensesKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses'] as const
}

export function getXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization'] as const
}

export function getXAmzTargetAWSLicenseManagerListResourceInventoryKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListResourceInventory'] as const
}

export function getXAmzTargetAWSLicenseManagerListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListTagsForResource'] as const
}

export function getXAmzTargetAWSLicenseManagerListTokensKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListTokens'] as const
}

export function getXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationKey() {
  return ['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration'] as const
}

export function getXAmzTargetAWSLicenseManagerRejectGrantKey() {
  return ['#X-Amz-Target=AWSLicenseManager.RejectGrant'] as const
}

export function getXAmzTargetAWSLicenseManagerTagResourceKey() {
  return ['#X-Amz-Target=AWSLicenseManager.TagResource'] as const
}

export function getXAmzTargetAWSLicenseManagerUntagResourceKey() {
  return ['#X-Amz-Target=AWSLicenseManager.UntagResource'] as const
}

export function getXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationKey() {
  return ['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration'] as const
}

export function getXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorKey() {
  return ['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator'] as const
}

export function getXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceKey() {
  return ['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource'] as const
}

export function getXAmzTargetAWSLicenseManagerUpdateServiceSettingsKey() {
  return ['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings'] as const
}

export function getPostXAmzTargetAWSLicenseManagerAcceptGrantKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.AcceptGrant',
    '/#X-Amz-Target=AWSLicenseManager.AcceptGrant',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerAcceptGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerAcceptGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.AcceptGrant'].post(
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

export function getPostXAmzTargetAWSLicenseManagerCheckInLicenseKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CheckInLicense',
    '/#X-Amz-Target=AWSLicenseManager.CheckInLicense',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCheckInLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCheckInLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CheckInLicense'].post(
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

export function getPostXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
    '/#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCheckoutBorrowLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerCheckoutLicenseKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
    '/#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCheckoutLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCheckoutLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.CheckoutLicense'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerCreateGrantKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateGrant',
    '/#X-Amz-Target=AWSLicenseManager.CreateGrant',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCreateGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCreateGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CreateGrant'].post(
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

export function getPostXAmzTargetAWSLicenseManagerCreateGrantVersionKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateGrantVersion',
    '/#X-Amz-Target=AWSLicenseManager.CreateGrantVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCreateGrantVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCreateGrantVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.CreateGrantVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicense',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicense',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCreateLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCreateLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CreateLicense'].post(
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

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseConfigurationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCreateLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCreateLicenseConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGenerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseVersionKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCreateLicenseVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCreateLicenseVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerCreateTokenKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateToken',
    '/#X-Amz-Target=AWSLicenseManager.CreateToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerCreateToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerCreateTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CreateToken'].post(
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

export function getPostXAmzTargetAWSLicenseManagerDeleteGrantKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteGrant',
    '/#X-Amz-Target=AWSLicenseManager.DeleteGrant',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerDeleteGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerDeleteGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.DeleteGrant'].post(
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

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteLicense',
    '/#X-Amz-Target=AWSLicenseManager.DeleteLicense',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerDeleteLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerDeleteLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.DeleteLicense'].post(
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

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerDeleteLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator',
    '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerDeleteTokenKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteToken',
    '/#X-Amz-Target=AWSLicenseManager.DeleteToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerDeleteToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerDeleteTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.DeleteToken'].post(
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

export function getPostXAmzTargetAWSLicenseManagerExtendLicenseConsumptionKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption',
    '/#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerExtendLicenseConsumption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerExtendLicenseConsumptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerGetAccessTokenKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetAccessToken',
    '/#X-Amz-Target=AWSLicenseManager.GetAccessToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerGetAccessToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerGetAccessTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.GetAccessToken'].post(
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

export function getPostXAmzTargetAWSLicenseManagerGetGrantKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetGrant',
    '/#X-Amz-Target=AWSLicenseManager.GetGrant',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerGetGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerGetGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.GetGrant'].post(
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

export function getPostXAmzTargetAWSLicenseManagerGetLicenseKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicense',
    '/#X-Amz-Target=AWSLicenseManager.GetLicense',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerGetLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerGetLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.GetLicense'].post(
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

export function getPostXAmzTargetAWSLicenseManagerGetLicenseConfigurationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerGetLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerGetLicenseConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerGetLicenseConversionTaskKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask',
    '/#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerGetLicenseConversionTask<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerGetLicenseConversionTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator',
    '/#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerGetLicenseManagerReportGenerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerGetLicenseUsageKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicenseUsage',
    '/#X-Amz-Target=AWSLicenseManager.GetLicenseUsage',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerGetLicenseUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerGetLicenseUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.GetLicenseUsage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerGetServiceSettingsKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetServiceSettings',
    '/#X-Amz-Target=AWSLicenseManager.GetServiceSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerGetServiceSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerGetServiceSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.GetServiceSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListDistributedGrantsKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListDistributedGrants',
    '/#X-Amz-Target=AWSLicenseManager.ListDistributedGrants',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListDistributedGrants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListDistributedGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListDistributedGrants'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
    '/#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseConfigurationsKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListLicenseConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListLicenseConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseConversionTasksKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListLicenseConversionTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListLicenseConversionTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListLicenseManagerReportGenerators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseVersionsKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseVersions',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListLicenseVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListLicenseVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListLicenseVersions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListLicensesKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenses',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenses',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListLicenses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListLicensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.ListLicenses'].post(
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

export function getPostXAmzTargetAWSLicenseManagerListReceivedGrantsKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListReceivedGrants',
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrants',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListReceivedGrants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListReceivedGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListReceivedGrants'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization',
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListReceivedLicensesKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses',
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListReceivedLicenses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListReceivedLicensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization',
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListResourceInventoryKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
    '/#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListResourceInventory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListResourceInventoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListResourceInventory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListTagsForResource',
    '/#X-Amz-Target=AWSLicenseManager.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerListTokensKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListTokens',
    '/#X-Amz-Target=AWSLicenseManager.ListTokens',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListTokens<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerListTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.ListTokens'].post(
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

export function getPostXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerListUsageForLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerRejectGrantKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.RejectGrant',
    '/#X-Amz-Target=AWSLicenseManager.RejectGrant',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerRejectGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerRejectGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.RejectGrant'].post(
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

export function getPostXAmzTargetAWSLicenseManagerTagResourceKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.TagResource',
    '/#X-Amz-Target=AWSLicenseManager.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.TagResource'].post(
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

export function getPostXAmzTargetAWSLicenseManagerUntagResourceKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UntagResource',
    '/#X-Amz-Target=AWSLicenseManager.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.UntagResource'].post(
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

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerUpdateLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGenerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSLicenseManagerUpdateServiceSettingsKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings',
    '/#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSLicenseManagerUpdateServiceSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSLicenseManagerUpdateServiceSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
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
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
