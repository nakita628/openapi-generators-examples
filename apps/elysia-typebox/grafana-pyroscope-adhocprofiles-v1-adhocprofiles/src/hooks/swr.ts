import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdhocprofilesV1AdHocProfileServiceKey() {
  return ['adhocprofiles.v1.AdHocProfileService'] as const
}

export function getPostAdhocprofilesV1AdHocProfileServiceDiffKey() {
  return [
    'adhocprofiles.v1.AdHocProfileService',
    '/adhocprofiles.v1.AdHocProfileService/Diff',
    'POST',
  ] as const
}

export function usePostAdhocprofilesV1AdHocProfileServiceDiff<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>[0]
      options: Parameters<
        (typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdhocprofilesV1AdHocProfileServiceDiffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']>[0]
        options: Parameters<
          (typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']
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
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']
            >[0]
            options: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Diff']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['adhocprofiles.v1.AdHocProfileService'].Diff.post(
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

export function getPostAdhocprofilesV1AdHocProfileServiceGetKey() {
  return [
    'adhocprofiles.v1.AdHocProfileService',
    '/adhocprofiles.v1.AdHocProfileService/Get',
    'POST',
  ] as const
}

export function usePostAdhocprofilesV1AdHocProfileServiceGet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>[0]
      options: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdhocprofilesV1AdHocProfileServiceGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']>[0]
        options: Parameters<
          (typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']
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
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']
            >[0]
            options: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Get']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['adhocprofiles.v1.AdHocProfileService'].Get.post(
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

export function getPostAdhocprofilesV1AdHocProfileServiceListKey() {
  return [
    'adhocprofiles.v1.AdHocProfileService',
    '/adhocprofiles.v1.AdHocProfileService/List',
    'POST',
  ] as const
}

export function usePostAdhocprofilesV1AdHocProfileServiceList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>[0]
      options: Parameters<
        (typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdhocprofilesV1AdHocProfileServiceListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']>[0]
        options: Parameters<
          (typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']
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
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']
            >[0]
            options: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['List']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['adhocprofiles.v1.AdHocProfileService'].List.post(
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

export function getPostAdhocprofilesV1AdHocProfileServiceUploadKey() {
  return [
    'adhocprofiles.v1.AdHocProfileService',
    '/adhocprofiles.v1.AdHocProfileService/Upload',
    'POST',
  ] as const
}

export function usePostAdhocprofilesV1AdHocProfileServiceUpload<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>[0]
      options: Parameters<
        (typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdhocprofilesV1AdHocProfileServiceUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']
        >[0]
        options: Parameters<
          (typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']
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
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']
            >[0]
            options: Parameters<
              (typeof client)['adhocprofiles.v1.AdHocProfileService']['Upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['adhocprofiles.v1.AdHocProfileService'].Upload.post(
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
