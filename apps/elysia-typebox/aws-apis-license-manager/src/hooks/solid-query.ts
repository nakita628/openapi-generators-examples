import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSLicenseManagerAcceptGrantMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.AcceptGrant',
    '/#X-Amz-Target=AWSLicenseManager.AcceptGrant',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerAcceptGrantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerAcceptGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.AcceptGrant'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerAcceptGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.AcceptGrant']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerAcceptGrantMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCheckInLicenseMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CheckInLicense',
    '/#X-Amz-Target=AWSLicenseManager.CheckInLicense',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCheckInLicenseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCheckInLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CheckInLicense'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCheckInLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckInLicense']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerCheckInLicenseMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
    '/#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCheckoutBorrowLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCheckoutLicenseMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
    '/#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCheckoutLicenseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCheckoutLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CheckoutLicense'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCheckoutLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CheckoutLicense']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerCheckoutLicenseMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCreateGrantMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateGrant',
    '/#X-Amz-Target=AWSLicenseManager.CreateGrant',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCreateGrantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCreateGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CreateGrant'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCreateGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrant']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerCreateGrantMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCreateGrantVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateGrantVersion',
    '/#X-Amz-Target=AWSLicenseManager.CreateGrantVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCreateGrantVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCreateGrantVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.CreateGrantVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCreateGrantVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateGrantVersion']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerCreateGrantVersionMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicense',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicense',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCreateLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CreateLicense'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCreateLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicense']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerCreateLicenseMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCreateLicenseConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCreateLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration']['post']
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
      getPostXAmzTargetAWSLicenseManagerCreateLicenseConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource']['post']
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
      getPostXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGenerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator']['post']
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
      getPostXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseVersionMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion',
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCreateLicenseVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCreateLicenseVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCreateLicenseVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateLicenseVersion']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerCreateLicenseVersionMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerCreateTokenMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.CreateToken',
    '/#X-Amz-Target=AWSLicenseManager.CreateToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerCreateTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerCreateTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.CreateToken'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerCreateToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.CreateToken']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerCreateTokenMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerDeleteGrantMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteGrant',
    '/#X-Amz-Target=AWSLicenseManager.DeleteGrant',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerDeleteGrantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerDeleteGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.DeleteGrant'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerDeleteGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteGrant']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerDeleteGrantMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteLicense',
    '/#X-Amz-Target=AWSLicenseManager.DeleteLicense',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerDeleteLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.DeleteLicense'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerDeleteLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicense']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerDeleteLicenseMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerDeleteLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration']['post']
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
      getPostXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator',
    '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator']['post']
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
      getPostXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerDeleteTokenMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.DeleteToken',
    '/#X-Amz-Target=AWSLicenseManager.DeleteToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerDeleteTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerDeleteTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.DeleteToken'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerDeleteToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.DeleteToken']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerDeleteTokenMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerExtendLicenseConsumptionMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption',
    '/#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerExtendLicenseConsumptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerExtendLicenseConsumptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerExtendLicenseConsumption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption']['post']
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
      getPostXAmzTargetAWSLicenseManagerExtendLicenseConsumptionMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerGetAccessTokenMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetAccessToken',
    '/#X-Amz-Target=AWSLicenseManager.GetAccessToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerGetAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerGetAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.GetAccessToken'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerGetAccessToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetAccessToken']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerGetAccessTokenMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerGetGrantMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetGrant',
    '/#X-Amz-Target=AWSLicenseManager.GetGrant',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerGetGrantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerGetGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.GetGrant'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerGetGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetGrant']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerGetGrantMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerGetLicenseMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicense',
    '/#X-Amz-Target=AWSLicenseManager.GetLicense',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerGetLicenseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerGetLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.GetLicense'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerGetLicense<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicense']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerGetLicenseMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerGetLicenseConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerGetLicenseConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerGetLicenseConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerGetLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration']['post']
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
      getPostXAmzTargetAWSLicenseManagerGetLicenseConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerGetLicenseConversionTaskMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask',
    '/#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerGetLicenseConversionTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerGetLicenseConversionTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerGetLicenseConversionTask<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask']['post']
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
      getPostXAmzTargetAWSLicenseManagerGetLicenseConversionTaskMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator',
    '/#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerGetLicenseManagerReportGenerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator']['post']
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
      getPostXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerGetLicenseUsageMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetLicenseUsage',
    '/#X-Amz-Target=AWSLicenseManager.GetLicenseUsage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerGetLicenseUsageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerGetLicenseUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerGetLicenseUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetLicenseUsage']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerGetLicenseUsageMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerGetServiceSettingsMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.GetServiceSettings',
    '/#X-Amz-Target=AWSLicenseManager.GetServiceSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerGetServiceSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerGetServiceSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.GetServiceSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerGetServiceSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.GetServiceSettings']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerGetServiceSettingsMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration']['post']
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
      getPostXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListDistributedGrantsMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListDistributedGrants',
    '/#X-Amz-Target=AWSLicenseManager.ListDistributedGrants',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListDistributedGrantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListDistributedGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListDistributedGrants'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListDistributedGrants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListDistributedGrants']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerListDistributedGrantsMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
    '/#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations']['post']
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
      getPostXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListLicenseConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListLicenseConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListLicenseConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations']['post']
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
      getPostXAmzTargetAWSLicenseManagerListLicenseConfigurationsMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListLicenseConversionTasksMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseConversionTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListLicenseConversionTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListLicenseConversionTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks']['post']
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
      getPostXAmzTargetAWSLicenseManagerListLicenseConversionTasksMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListLicenseManagerReportGenerators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators']['post']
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
      getPostXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource']['post']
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
      getPostXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListLicenseVersionsMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenseVersions',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListLicenseVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListLicenseVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListLicenseVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListLicenseVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenseVersions']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerListLicenseVersionsMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListLicensesMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListLicenses',
    '/#X-Amz-Target=AWSLicenseManager.ListLicenses',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListLicensesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.ListLicenses'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListLicenses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListLicenses']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerListLicensesMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListReceivedGrantsMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListReceivedGrants',
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrants',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListReceivedGrantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListReceivedGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListReceivedGrants'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListReceivedGrants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrants']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerListReceivedGrantsMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization',
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization']['post']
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
      getPostXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListReceivedLicensesMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses',
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListReceivedLicensesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListReceivedLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListReceivedLicenses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerListReceivedLicensesMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization',
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization']['post']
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
      getPostXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListResourceInventoryMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
    '/#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListResourceInventoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListResourceInventoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListResourceInventory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListResourceInventory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListResourceInventory']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerListResourceInventoryMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListTagsForResource',
    '/#X-Amz-Target=AWSLicenseManager.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListTokensMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListTokens',
    '/#X-Amz-Target=AWSLicenseManager.ListTokens',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.ListTokens'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListTokens<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListTokens']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerListTokensMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerListUsageForLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration']['post']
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
      getPostXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerRejectGrantMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.RejectGrant',
    '/#X-Amz-Target=AWSLicenseManager.RejectGrant',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerRejectGrantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerRejectGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.RejectGrant'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerRejectGrant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.RejectGrant']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerRejectGrantMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.TagResource',
    '/#X-Amz-Target=AWSLicenseManager.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerTagResourceMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UntagResource',
    '/#X-Amz-Target=AWSLicenseManager.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSLicenseManager.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerUntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration',
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerUpdateLicenseConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration']['post']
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
      getPostXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGenerator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator']['post']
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
      getPostXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource']['post']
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
      getPostXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSLicenseManagerUpdateServiceSettingsMutationKey() {
  return [
    '#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings',
    '/#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSLicenseManagerUpdateServiceSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSLicenseManagerUpdateServiceSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSLicenseManagerUpdateServiceSettings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']>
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
                (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSLicenseManager.UpdateServiceSettings']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSLicenseManagerUpdateServiceSettingsMutationOptions<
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
