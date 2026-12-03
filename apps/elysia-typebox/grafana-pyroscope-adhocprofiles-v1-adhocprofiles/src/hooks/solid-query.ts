import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdhocprofilesV1AdHocProfileServiceKey() {
  return ['adhocprofiles.v1.AdHocProfileService'] as const
}

export function getPostAdhocprofilesV1AdHocProfileServiceDiffMutationKey() {
  return [
    'adhocprofiles.v1.AdHocProfileService',
    '/adhocprofiles.v1.AdHocProfileService/Diff',
    'POST',
  ] as const
}

export function getPostAdhocprofilesV1AdHocProfileServiceDiffMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>[0]
      options: Parameters<
        (typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdhocprofilesV1AdHocProfileServiceDiffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['adhocprofiles.v1.AdHocProfileService'].Diff.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdhocprofilesV1AdHocProfileServiceDiff<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>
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
              ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']
            >[0]
            options: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']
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
    const mutationDefaults = getPostAdhocprofilesV1AdHocProfileServiceDiffMutationOptions<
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

export function getPostAdhocprofilesV1AdHocProfileServiceGetMutationKey() {
  return [
    'adhocprofiles.v1.AdHocProfileService',
    '/adhocprofiles.v1.AdHocProfileService/Get',
    'POST',
  ] as const
}

export function getPostAdhocprofilesV1AdHocProfileServiceGetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>[0]
      options: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdhocprofilesV1AdHocProfileServiceGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['adhocprofiles.v1.AdHocProfileService'].Get.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdhocprofilesV1AdHocProfileServiceGet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>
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
              ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']
            >[0]
            options: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']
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
    const mutationDefaults = getPostAdhocprofilesV1AdHocProfileServiceGetMutationOptions<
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

export function getPostAdhocprofilesV1AdHocProfileServiceListMutationKey() {
  return [
    'adhocprofiles.v1.AdHocProfileService',
    '/adhocprofiles.v1.AdHocProfileService/List',
    'POST',
  ] as const
}

export function getPostAdhocprofilesV1AdHocProfileServiceListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>[0]
      options: Parameters<
        (typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdhocprofilesV1AdHocProfileServiceListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['adhocprofiles.v1.AdHocProfileService'].List.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdhocprofilesV1AdHocProfileServiceList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>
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
              ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']
            >[0]
            options: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']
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
    const mutationDefaults = getPostAdhocprofilesV1AdHocProfileServiceListMutationOptions<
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

export function getPostAdhocprofilesV1AdHocProfileServiceUploadMutationKey() {
  return [
    'adhocprofiles.v1.AdHocProfileService',
    '/adhocprofiles.v1.AdHocProfileService/Upload',
    'POST',
  ] as const
}

export function getPostAdhocprofilesV1AdHocProfileServiceUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>[0]
      options: Parameters<
        (typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdhocprofilesV1AdHocProfileServiceUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['adhocprofiles.v1.AdHocProfileService'].Upload.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAdhocprofilesV1AdHocProfileServiceUpload<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>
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
              ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']
            >[0]
            options: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']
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
    const mutationDefaults = getPostAdhocprofilesV1AdHocProfileServiceUploadMutationOptions<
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
