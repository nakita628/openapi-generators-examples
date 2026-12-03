import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetCloudHsmFrontendServiceAddTagsToResourceKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceCreateHapgKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.CreateHapg'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceCreateHsmKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.CreateHsm'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceCreateLunaClientKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDeleteHapgKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDeleteHsmKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDeleteLunaClientKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDescribeHapgKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDescribeHsmKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceDescribeLunaClientKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceGetConfigKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.GetConfig'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListAvailableZonesKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListHapgsKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListHapgs'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListHsmsKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListHsms'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListLunaClientsKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceModifyHapgKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceModifyHsmKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceModifyLunaClientKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient'] as const
}

export function getXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceKey() {
  return ['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource'] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceAddTagsToResourceMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource',
    '/#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceAddTagsToResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceAddTagsToResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceAddTagsToResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource']['post']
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
      getPostXAmzTargetCloudHsmFrontendServiceAddTagsToResourceMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceCreateHapgMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.CreateHapg',
    '/#X-Amz-Target=CloudHsmFrontendService.CreateHapg',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceCreateHapgMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceCreateHapgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.CreateHapg'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceCreateHapg<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHapg']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceCreateHapgMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceCreateHsmMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.CreateHsm',
    '/#X-Amz-Target=CloudHsmFrontendService.CreateHsm',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceCreateHsmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceCreateHsmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.CreateHsm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceCreateHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateHsm']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceCreateHsmMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceCreateLunaClientMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient',
    '/#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceCreateLunaClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceCreateLunaClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceCreateLunaClient<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.CreateLunaClient']['post']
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
      getPostXAmzTargetCloudHsmFrontendServiceCreateLunaClientMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteHapgMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DeleteHapg',
    '/#X-Amz-Target=CloudHsmFrontendService.DeleteHapg',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteHapgMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceDeleteHapgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceDeleteHapg<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHapg']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceDeleteHapgMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteHsmMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DeleteHsm',
    '/#X-Amz-Target=CloudHsmFrontendService.DeleteHsm',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteHsmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceDeleteHsmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceDeleteHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteHsm']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceDeleteHsmMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteLunaClientMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient',
    '/#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceDeleteLunaClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceDeleteLunaClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceDeleteLunaClient<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DeleteLunaClient']['post']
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
      getPostXAmzTargetCloudHsmFrontendServiceDeleteLunaClientMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeHapgMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DescribeHapg',
    '/#X-Amz-Target=CloudHsmFrontendService.DescribeHapg',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeHapgMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceDescribeHapgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.DescribeHapg'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceDescribeHapg<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHapg']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceDescribeHapgMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeHsmMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DescribeHsm',
    '/#X-Amz-Target=CloudHsmFrontendService.DescribeHsm',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeHsmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceDescribeHsmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.DescribeHsm'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceDescribeHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeHsm']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceDescribeHsmMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeLunaClientMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient',
    '/#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceDescribeLunaClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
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
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceDescribeLunaClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceDescribeLunaClient<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.DescribeLunaClient']['post']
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
      getPostXAmzTargetCloudHsmFrontendServiceDescribeLunaClientMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceGetConfigMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.GetConfig',
    '/#X-Amz-Target=CloudHsmFrontendService.GetConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceGetConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceGetConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.GetConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceGetConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.GetConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceGetConfigMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceListAvailableZonesMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones',
    '/#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceListAvailableZonesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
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
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceListAvailableZonesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceListAvailableZones<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListAvailableZones']['post']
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
      getPostXAmzTargetCloudHsmFrontendServiceListAvailableZonesMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceListHapgsMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListHapgs',
    '/#X-Amz-Target=CloudHsmFrontendService.ListHapgs',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceListHapgsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceListHapgsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.ListHapgs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceListHapgs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHapgs']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceListHapgsMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceListHsmsMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListHsms',
    '/#X-Amz-Target=CloudHsmFrontendService.ListHsms',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceListHsmsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceListHsmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.ListHsms'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceListHsms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListHsms']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceListHsmsMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceListLunaClientsMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListLunaClients',
    '/#X-Amz-Target=CloudHsmFrontendService.ListLunaClients',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceListLunaClientsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceListLunaClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.ListLunaClients'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceListLunaClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListLunaClients']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceListLunaClientsMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource',
    '/#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource']['post']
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
      getPostXAmzTargetCloudHsmFrontendServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceModifyHapgMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ModifyHapg',
    '/#X-Amz-Target=CloudHsmFrontendService.ModifyHapg',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceModifyHapgMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceModifyHapgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceModifyHapg<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHapg']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceModifyHapgMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceModifyHsmMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ModifyHsm',
    '/#X-Amz-Target=CloudHsmFrontendService.ModifyHsm',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceModifyHsmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceModifyHsmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceModifyHsm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyHsm']['post']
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
    const mutationDefaults = getPostXAmzTargetCloudHsmFrontendServiceModifyHsmMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceModifyLunaClientMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient',
    '/#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceModifyLunaClientMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceModifyLunaClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceModifyLunaClient<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']>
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient']['post']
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
      getPostXAmzTargetCloudHsmFrontendServiceModifyLunaClientMutationOptions<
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

export function getPostXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceMutationKey() {
  return [
    '#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource',
    '/#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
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
          (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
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
                (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource']['post']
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
      getPostXAmzTargetCloudHsmFrontendServiceRemoveTagsFromResourceMutationOptions<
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
